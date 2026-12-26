import { describe, expect, it, vi } from 'vitest';

import type { TrpcContext } from '@/lib/trpc/context';

import { sendContactNotification } from '@/lib/contact-notification';
import { marketingRouter } from '@/lib/trpc/routers/marketing';

// ── Mocks ──────────────────────────────────────────────────────
vi.mock('@/lib/rate-limit', () => ({
  contactLimiter: {
    limit: vi.fn().mockResolvedValue({ success: true, remaining: 4 }),
  },
  authLimiter: {
    limit: vi.fn().mockResolvedValue({ success: true, remaining: 9 }),
  },
}));

vi.mock('@/lib/contact-notification', () => ({
  sendContactNotification: vi.fn().mockResolvedValue(true),
}));

vi.mock('@/lib/logger', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn() },
}));

// ── Helpers ────────────────────────────────────────────────────
function createCaller(overrides: Partial<TrpcContext> = {}) {
  const ctx: TrpcContext = {
    session: null,
    prisma: {
      contactSubmission: { create: vi.fn().mockResolvedValue({}) },
    } as unknown as TrpcContext['prisma'],
    ip: '127.0.0.1',
    ...overrides,
  };
  return marketingRouter.createCaller(ctx);
}

const brokenDatabase = () =>
  ({
    contactSubmission: { create: vi.fn().mockRejectedValue(new Error('no database')) },
  }) as unknown as TrpcContext['prisma'];

const validInput = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  company: 'Acme Corp',
  engagement: 'lift' as const,
  workflow: 'I want to automate inbox triage for my support team.',
};

// ── Tests ──────────────────────────────────────────────────────
describe('marketingRouter.contact.submit', () => {
  it('accepts a valid submission', async () => {
    const result = await createCaller().contact.submit(validInput);
    expect(result.ok).toBe(true);
    expect(result.ticketId).toBeTruthy();
  });

  it('silently accepts honeypot submissions', async () => {
    const result = await createCaller().contact.submit({ ...validInput, hp: '' });
    expect(result.ok).toBe(true);
  });

  it('returns a valid ticketId (UUID)', async () => {
    const result = await createCaller().contact.submit(validInput);
    expect(result.ticketId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
  });

  it('emails us a copy under the same reference', async () => {
    vi.mocked(sendContactNotification).mockClear();
    const result = await createCaller().contact.submit(validInput);
    expect(sendContactNotification).toHaveBeenCalledOnce();
    expect(sendContactNotification).toHaveBeenCalledWith(
      expect.objectContaining({ email: validInput.email, workflow: validInput.workflow }),
      result.ticketId,
    );
  });

  it('still accepts the message when the email cannot be sent', async () => {
    vi.mocked(sendContactNotification).mockResolvedValueOnce(false);
    await expect(createCaller().contact.submit(validInput)).resolves.toMatchObject({ ok: true });
  });

  it('still accepts the message when it cannot be saved but the email went out', async () => {
    const result = await createCaller({ prisma: brokenDatabase() }).contact.submit(validInput);
    expect(result.ok).toBe(true);
    expect(sendContactNotification).toHaveBeenLastCalledWith(expect.anything(), result.ticketId);
  });

  it('tells the visitor when the message was neither saved nor emailed', async () => {
    vi.mocked(sendContactNotification).mockResolvedValueOnce(false);
    await expect(
      createCaller({ prisma: brokenDatabase() }).contact.submit(validInput),
    ).rejects.toThrow('could not be delivered');
  });

  it('rejects when rate limited', async () => {
    const { contactLimiter } = await import('@/lib/rate-limit');
    vi.mocked(contactLimiter.limit).mockResolvedValueOnce(
      // The in-memory mock returns fewer fields than Upstash's RatelimitResponse.
      // The router only reads `.success`, so the mock is behaviourally correct.
      { success: false, remaining: 0 } as never,
    );

    await expect(createCaller().contact.submit(validInput)).rejects.toThrow('Too many submissions');
  });
});
