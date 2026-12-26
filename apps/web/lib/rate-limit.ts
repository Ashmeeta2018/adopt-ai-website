import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

import { env } from './env';
import { logger } from './logger';

/**
 * Edge-friendly token-bucket rate limit. Backed by Upstash Redis in prod,
 * an in-memory map in dev (so dev still works without Redis). The map also takes
 * over when Redis is down: a counter must never be what loses a visitor's message.
 */
const redisAvailable = !!env.UPSTASH_REDIS_REST_URL && !!env.UPSTASH_REDIS_REST_TOKEN;

const redis = redisAvailable
  ? new Redis({
      url: env.UPSTASH_REDIS_REST_URL!,
      token: env.UPSTASH_REDIS_REST_TOKEN!,
      retry: { retries: 1, backoff: () => 100 },
    })
  : null;

interface InMemoryStore {
  hits: Map<string, { count: number; resetAt: number }>;
}

const memStore: InMemoryStore = { hits: new Map() };

function inMemoryLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = memStore.hits.get(key);
  if (!entry || entry.resetAt < now) {
    memStore.hits.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: limit - 1, reset: now + windowMs };
  }
  if (entry.count >= limit) {
    return { success: false, remaining: 0, reset: entry.resetAt };
  }
  entry.count += 1;
  return { success: true, remaining: limit - entry.count, reset: entry.resetAt };
}

export function createRateLimiter(name: string, limit: number, window: `${number} ${'s' | 'm'}`) {
  const ms = window.endsWith('s') ? parseInt(window) * 1000 : parseInt(window) * 60 * 1000;
  const countHere = (key: string) => inMemoryLimit(`${name}:${key}`, limit, ms);

  if (!redis) {
    return { limit: (key: string) => Promise.resolve(countHere(key)) };
  }

  const shared = new Ratelimit({
    redis,
    limiter: Ratelimit.tokenBucket(limit, window, limit),
    prefix: `rl:${name}`,
    analytics: true,
    timeout: 2000,
  });
  return {
    limit: async (key: string) => {
      try {
        const result = await shared.limit(key);
        // Past its time limit Upstash lets everyone through, so count here instead.
        if (result.reason !== 'timeout') return result;
        logger.warn({ limiter: name, reason: 'timeout' }, 'rate limit: Redis is too slow');
      } catch (error) {
        const reason = error instanceof Error ? error.name : 'unknown';
        logger.warn({ limiter: name, reason }, 'rate limit: Redis cannot be reached');
      }
      return countHere(key);
    },
  };
}

export const contactLimiter = createRateLimiter('contact', 5, '1 m');
export const authLimiter = createRateLimiter('auth', 10, '5 m');
