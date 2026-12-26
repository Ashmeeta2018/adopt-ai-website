import { siteContact } from '@adopt-ai/ui-web/contact';

import type { ContactSubmitInput } from '@adopt-ai/api-contract';

import { env } from '@/lib/env';
import { logger } from '@/lib/logger';

const engagementNames: Record<ContactSubmitInput['engagement'], string> = {
  spark: 'Spark',
  lift: 'Lift',
  scale: 'Scale',
  'not-sure': 'Not sure yet',
};

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/**
 * Emails us a copy of a contact form message, with the sender as the reply address.
 * A failure is logged and returned as false; the visitor only hears about it when the
 * message could not be saved either.
 */
export async function sendContactNotification(
  message: Omit<ContactSubmitInput, 'hp'>,
  ticketId: string,
): Promise<boolean> {
  if (!env.AUTH_RESEND_KEY) {
    logger.warn({ ticketId }, 'contact notification skipped: AUTH_RESEND_KEY is not set');
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.AUTH_RESEND_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `contact-${ticketId}`,
      },
      body: JSON.stringify({
        from: env.CONTACT_EMAIL_FROM,
        to: [env.CONTACT_NOTIFY_EMAIL ?? siteContact.email],
        reply_to: message.email,
        subject: `Website message from ${oneLine(message.name)}, ${oneLine(message.company)}`,
        text: [
          `Name: ${oneLine(message.name)}`,
          `Email: ${message.email}`,
          `Company: ${oneLine(message.company)}`,
          `Project: ${engagementNames[message.engagement]}`,
          '',
          message.workflow,
          '',
          'Reply to this email to answer them.',
          `Reference: ${ticketId}`,
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      logger.error({ ticketId, status: response.status }, 'contact notification was refused');
      return false;
    }
    return true;
  } catch (error) {
    const reason = error instanceof Error ? error.name : 'unknown';
    logger.error({ ticketId, reason }, 'contact notification failed');
    return false;
  }
}
