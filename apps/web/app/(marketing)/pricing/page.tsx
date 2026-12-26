import { AmbientOrbs, Button, EmberText, Eyebrow, SiteFooter, SiteNav } from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Fixed-price. Built for SMBs. Real automation, real budgets.',
};

const tiers = [
  {
    name: 'Spark',
    build: '$2,400',
    operate: '+ $149 / mo',
    sub: 'One agent · 2 weeks',
    cta: 'Start a Spark project',
    dark: false,
    flag: null,
  },
  {
    name: 'Lift',
    build: '$5,800',
    operate: '+ $499 / mo',
    sub: 'Up to 3 agents · 5–6 weeks',
    cta: 'Talk to an architect',
    dark: true,
    flag: 'Recommended',
  },
  {
    name: 'Scale',
    build: 'from $12,000',
    operate: '+ retainer from $799 / mo',
    sub: 'Custom · 8–12 weeks',
    cta: 'Request a scoping call',
    dark: false,
    flag: null,
  },
];

export default function PricingPage() {
  return (
    <main className="bg-cream text-ink">
      <SiteNav current="pricing" />
      <section className="relative px-6 py-32 md:px-14">
        <AmbientOrbs intensity={0.25} />
        <div className="relative mx-auto max-w-[1080px] text-center">
          <Eyebrow className="mb-5">Pricing · Fixed-price · Built for SMBs</Eyebrow>
          <h1 className="font-display text-page">
            Real automation. <EmberText>Real budgets.</EmberText>
          </h1>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-7 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={
                t.dark
                  ? 'border-hairline-dark bg-ink text-cream relative rounded-3xl border p-8'
                  : 'border-hairline bg-paper relative rounded-3xl border p-8'
              }
            >
              {t.flag && (
                <div className="bg-ember-cta text-label text-cream tracking-label absolute -top-3 left-8 rounded-full px-3 py-1 font-mono font-medium uppercase">
                  {t.flag}
                </div>
              )}
              <h3 className="font-display text-heading font-medium">{t.name}</h3>
              <div className="font-display text-heading mt-6 font-medium">{t.build}</div>
              <div className={t.dark ? 'text-cream-soft mt-1' : 'text-ink-soft mt-1'}>
                {t.operate}
              </div>
              <div className={t.dark ? 'text-cream-soft mt-6' : 'text-ink-soft mt-6'}>{t.sub}</div>
              <div className="mt-10">
                <Link href="/book" className="block">
                  <Button variant={t.dark ? 'primary' : 'dark'} className="w-full">
                    {t.cta}
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-hairline border-t px-6 py-24 md:px-14">
        <div className="mx-auto max-w-[1080px] text-center">
          <h2 className="font-display text-section">
            If it can&rsquo;t pay back in <EmberText>eight weeks</EmberText>, we won&rsquo;t start.
          </h2>
          <div className="text-small text-ink-soft mt-10 flex flex-wrap justify-center gap-x-16 gap-y-6">
            <span>Fixed-price builds</span>
            <span>Cancel monthly</span>
            <span>$0 per-seat fees</span>
          </div>
        </div>
      </section>

      <SiteFooter dark={false} />
    </main>
  );
}
