import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const client = { id: 'user-1', name: 'Client', email: 'client@example.com', image: null };

vi.mock('@adopt-ai/db', () => ({
  prisma: {
    user: { findUnique: vi.fn(() => Promise.resolve(client)) },
    membership: {
      findMany: vi.fn(() => Promise.resolve([{ organisationId: 'org-1', role: 'OWNER' }])),
    },
  },
}));
vi.mock('@/lib/auth', () => ({ auth: vi.fn(() => Promise.resolve(null)) }));

const okta = vi.fn(() => Promise.resolve(Response.json({ email: client.email })));

async function sessionForToken() {
  vi.resetModules();
  const { createContext } = await import('@/lib/trpc/context');
  const request = new Request('https://site.example/api/trpc/x', {
    headers: { authorization: 'Bearer some-token' },
  });
  return (await createContext(request)).session;
}

async function providerNames() {
  vi.resetModules();
  const { authConfig } = await import('@adopt-ai/auth');
  return authConfig.providers.map((p) => p.name);
}

describe('Okta sign-in switch', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', okta);
    vi.stubEnv('AUTH_OKTA_ID', 'id');
    vi.stubEnv('AUTH_OKTA_SECRET', 'secret');
    vi.stubEnv('AUTH_OKTA_ISSUER', 'https://okta.example');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    okta.mockClear();
  });

  it('is off by default, even when Okta details are filled in', async () => {
    expect(await sessionForToken()).toBeNull();
    expect(okta).not.toHaveBeenCalled();
    expect(await providerNames()).not.toContain('Okta');
  });

  it('works once it is switched on', async () => {
    vi.stubEnv('AUTH_OKTA_ENABLED', 'true');
    expect((await sessionForToken())?.user.email).toBe(client.email);
    expect(await providerNames()).toContain('Okta');
  });

  it('stays off when a detail is missing', async () => {
    vi.stubEnv('AUTH_OKTA_ENABLED', 'true');
    vi.stubEnv('AUTH_OKTA_SECRET', '');
    expect(await sessionForToken()).toBeNull();
    expect(okta).not.toHaveBeenCalled();
    expect(await providerNames()).not.toContain('Okta');
  });
});
