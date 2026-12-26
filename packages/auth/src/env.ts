import { z } from 'zod';

const envSchema = z.object({
  AUTH_SECRET:
    process.env.NODE_ENV === 'production'
      ? z.string().min(32, 'AUTH_SECRET must be set explicitly in production')
      : z.string().min(1).default('dev-local-only-secret-not-for-production-please-rotate'),
  AUTH_TRUST_HOST: z
    .union([z.literal('true'), z.literal('false')])
    .default('false')
    .transform((v) => v === 'true'),
  AUTH_RESEND_KEY: z.string().optional(),
  AUTH_EMAIL_FROM: z.string().email().default('onboarding@resend.dev'),
  AUTH_OKTA_ENABLED: z
    .union([z.literal('true'), z.literal('false')])
    .default('false')
    .transform((v) => v === 'true'),
  AUTH_OKTA_ID: z.string().optional(),
  AUTH_OKTA_SECRET: z.string().optional(),
  AUTH_OKTA_ISSUER: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});

export const authEnv = envSchema.parse({
  AUTH_SECRET: process.env.AUTH_SECRET,
  AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST,
  AUTH_RESEND_KEY: process.env.AUTH_RESEND_KEY,
  AUTH_EMAIL_FROM: process.env.AUTH_EMAIL_FROM,
  AUTH_OKTA_ENABLED: process.env.AUTH_OKTA_ENABLED,
  AUTH_OKTA_ID: process.env.AUTH_OKTA_ID,
  AUTH_OKTA_SECRET: process.env.AUTH_OKTA_SECRET,
  AUTH_OKTA_ISSUER: process.env.AUTH_OKTA_ISSUER,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

export type AuthEnv = typeof authEnv;

/**
 * Okta details, or null while Okta is off. The portal button, the sign-in provider
 * and API tokens all go through this, so they are always on or off together.
 * Only switch it on with the address of an Okta organisation you control.
 */
export const oktaSettings =
  authEnv.AUTH_OKTA_ENABLED &&
  authEnv.AUTH_OKTA_ID &&
  authEnv.AUTH_OKTA_SECRET &&
  authEnv.AUTH_OKTA_ISSUER
    ? {
        clientId: authEnv.AUTH_OKTA_ID,
        clientSecret: authEnv.AUTH_OKTA_SECRET,
        issuer: authEnv.AUTH_OKTA_ISSUER,
      }
    : null;
