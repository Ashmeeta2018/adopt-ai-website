import { AmbientOrbs, Button, EmberText, Eyebrow } from '@adopt-ai/ui-web';
import Link from 'next/link';

export function Cta() {
  return (
    <section className="bg-void text-cream relative overflow-hidden px-6 py-32 md:px-14">
      <AmbientOrbs intensity={0.7} dark />
      <div className="relative mx-auto max-w-[920px] text-center">
        <Eyebrow tone="glow" className="mb-6">
          Ready when you are
        </Eyebrow>
        <h2 className="font-display text-section">
          Pick one workflow. <EmberText>We&rsquo;ll handle the rest.</EmberText>
        </h2>
        <p className="text-cream-soft text-lead mx-auto mt-7 max-w-[640px]">
          A 30-minute call. We&rsquo;ll tell you whether what you&rsquo;re after is a fit, what it
          would cost, and roughly how long it would take. No deck, no pitch.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <Link href="/book">
            <Button variant="primary" size="lg">
              Book a 30-min call
            </Button>
          </Link>
          <Link href="/pricing">
            <Button variant="ghost" dark size="lg">
              See pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
