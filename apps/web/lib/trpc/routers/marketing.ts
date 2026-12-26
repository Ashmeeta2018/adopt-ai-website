import { contactSubmitInput } from '@adopt-ai/api-contract';
import { TRPCError } from '@trpc/server';

import { publicProcedure, router } from '../trpc';

import { sendContactNotification } from '@/lib/contact-notification';
import { logger } from '@/lib/logger';
import { contactLimiter } from '@/lib/rate-limit';

export const marketingRouter = router({
  contact: router({
    submit: publicProcedure.input(contactSubmitInput).mutation(async ({ input, ctx }) => {
      // Honeypot — silently drop bot submissions.
      if (input.hp) {
        return { ok: true as const, ticketId: 'honeypot' };
      }

      const key = ctx.ip ?? input.email;
      const limited = await contactLimiter.limit(key);
      if (!limited.success) {
        throw new TRPCError({
          code: 'TOO_MANY_REQUESTS',
          message: 'Too many submissions. Try again in a minute.',
        });
      }

      logger.info({ engagement: input.engagement }, 'contact.submit received');

      const ticketId = crypto.randomUUID();
      const membership = ctx.session?.user?.memberships?.[0];
      let saved = true;
      try {
        await ctx.prisma.contactSubmission.create({
          data: {
            name: input.name,
            email: input.email,
            company: input.company,
            engagement: input.engagement,
            workflow: input.workflow,
            ticketId,
            organisationId: membership?.organisationId,
          },
        });
      } catch (error) {
        saved = false;
        // Only the name: the full text of a database error can repeat what was typed.
        const reason = error instanceof Error ? error.name : 'unknown';
        logger.error({ ticketId, reason }, 'contact message could not be saved');
      }

      const emailed = await sendContactNotification(input, ticketId);
      logger.info({ ticketId, saved, emailed }, 'contact.submit handled');
      if (!saved && !emailed) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'The message could not be delivered.',
        });
      }
      return { ok: true as const, ticketId };
    }),
  }),
});
