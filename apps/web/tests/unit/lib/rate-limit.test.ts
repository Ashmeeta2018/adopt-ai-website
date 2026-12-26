import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '@/lib/logger';
import { createRateLimiter } from '@/lib/rate-limit';

const { sharedLimit } = vi.hoisted(() => ({ sharedLimit: vi.fn() }));

vi.mock('@upstash/redis', () => ({ Redis: vi.fn() }));
vi.mock('@upstash/ratelimit', () => ({
  Ratelimit: class {
    static tokenBucket = vi.fn();
    limit = sharedLimit;
  },
}));
vi.mock('@/lib/env', () => ({
  env: { UPSTASH_REDIS_REST_URL: 'https://redis.example.com', UPSTASH_REDIS_REST_TOKEN: 'token' },
}));
vi.mock('@/lib/logger', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn() },
}));

describe('createRateLimiter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('uses the shared count while Redis answers', async () => {
    sharedLimit.mockResolvedValue({ success: false, remaining: 0 });
    await expect(createRateLimiter('shared', 5, '1 m').limit('a')).resolves.toMatchObject({
      success: false,
    });
    expect(logger.warn).not.toHaveBeenCalled();
  });

  it('keeps counting on its own when Redis cannot be reached', async () => {
    sharedLimit.mockRejectedValue(new TypeError('fetch failed'));
    const limiter = createRateLimiter('down', 2, '1 m');
    const results = [await limiter.limit('a'), await limiter.limit('a'), await limiter.limit('a')];
    expect(results.map((r) => r.success)).toEqual([true, true, false]);
    await expect(limiter.limit('b')).resolves.toMatchObject({ success: true });
    expect(logger.warn).toHaveBeenCalled();
  });

  it('keeps counting on its own when Redis is too slow', async () => {
    // Upstash lets everyone through when its own time limit passes.
    sharedLimit.mockResolvedValue({ success: true, remaining: 0, reason: 'timeout' });
    const limiter = createRateLimiter('slow', 1, '1 m');
    await expect(limiter.limit('a')).resolves.toMatchObject({ success: true });
    await expect(limiter.limit('a')).resolves.toMatchObject({ success: false });
  });
});
