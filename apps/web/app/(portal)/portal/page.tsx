import { oktaSettings } from '@adopt-ai/auth';
import { AmbientOrbs, AmbientRings, BrandMark, Eyebrow } from '@adopt-ai/ui-web';

import type { Metadata } from 'next';

import { PortalLoginCard } from '@/components/portal/PortalLoginCard';

export const metadata: Metadata = {
  title: 'Client Portal',
  description: 'Sign in to monitor your agents, runs, and weekly reports.',
};

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="bg-void text-cream relative min-h-screen overflow-hidden">
      <AmbientOrbs intensity={1} dark />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-85">
        <AmbientRings size={920} dark />
      </div>

      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20">
        <div className="mb-10 flex flex-col items-center gap-4">
          <BrandMark size={56} withType={false} />
          <Eyebrow tone="glow">Client Portal</Eyebrow>
        </div>

        <PortalLoginCard urlError={error} showSso={oktaSettings !== null} />

        <p className="text-label text-cream-soft tracking-label mt-12 font-mono font-medium uppercase">
          © 2026 Adopt AI
        </p>
      </div>
    </main>
  );
}
