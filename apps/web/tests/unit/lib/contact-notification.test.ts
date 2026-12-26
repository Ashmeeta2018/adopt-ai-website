import { siteContact } from '@adopt-ai/ui-web/contact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { sendContactNotification } from '@/lib/contact-notification';
import { env } from '@/lib/env';
import { logger } from '@/lib/logger';

vi.mock('@/lib/env', () => ({
  env: { AUTH_RESEND_KEY: 'test-key', CONTACT_EMAIL_FROM: 'Site <site@example.com>' },
}));
vi.mock('@/lib/logger', () => ({
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn() },
}));

const message = {
  name: 'Jane\nDoe',
  email: 'jane@example.com',
  company: 'Acme Corp',
  engagement: 'lift' as const,
  workflow: 'I want to automate inbox triage for my support team.',
};

const fetchMock = vi.fn<typeof fetch>();
const sentBody = () =>
  JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string) as Record<string, unknown>;

describe('sendContactNotification', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(new Response('{}', { status: 200 }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    env.AUTH_RESEND_KEY = 'test-key';
    env.CONTACT_NOTIFY_EMAIL = undefined;
  });

  it('writes to our address, with the sender as the reply address', async () => {
    await expect(sendContactNotification(message, 'ref-1')).resolves.toBe(true);
    const body = sentBody();
    expect(body.to).toEqual([siteContact.email]);
    expect(body.reply_to).toBe('jane@example.com');
    expect(body.subject).toBe('Website message from Jane Doe, Acme Corp');
    expect(body.text).toContain(message.workflow);
    expect(body.text).toContain('ref-1');
  });

  it('uses the configured address when there is one', async () => {
    env.CONTACT_NOTIFY_EMAIL = 'team@example.com';
    await sendContactNotification(message, 'ref-2');
    expect(sentBody().to).toEqual(['team@example.com']);
  });

  it('does nothing without a Resend key', async () => {
    env.AUTH_RESEND_KEY = undefined;
    await expect(sendContactNotification(message, 'ref-3')).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ['a refusal', () => fetchMock.mockResolvedValueOnce(new Response('no', { status: 403 }))],
    ['a network error', () => fetchMock.mockRejectedValueOnce(new Error('offline'))],
  ])("logs %s without the visitor's details", async (_label, arrange) => {
    arrange();
    await expect(sendContactNotification(message, 'ref-4')).resolves.toBe(false);
    expect(logger.error).toHaveBeenCalledOnce();
    expect(JSON.stringify(vi.mocked(logger.error).mock.calls)).not.toMatch(/jane|acme/i);
  });
});
