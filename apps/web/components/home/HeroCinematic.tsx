import {
  AgentPill,
  AmbientOrbs,
  AmbientRings,
  Button,
  EmberText,
  Eyebrow,
  FloatingChip,
} from '@adopt-ai/ui-web';
import Link from 'next/link';

export function HeroCinematic() {
  return (
    <section className="relative overflow-hidden px-6 pb-[108px] pt-[72px] md:min-h-[820px] md:px-[72px]">
      <AmbientOrbs intensity={1} dark />

      {/* Concentric rings centered behind the headline */}
      <div className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 opacity-85">
        <AmbientRings size={920} dark />
      </div>

      {/* Secondary reverse-spinning ring */}
      <div
        className="animate-ring-spin-reverse pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2"
        style={{ width: 640, height: 640 }}
      >
        <svg viewBox="0 0 200 200" width={640} height={640}>
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="rgba(230,126,34,0.18)"
            strokeWidth="0.4"
            strokeDasharray="1 6"
          />
        </svg>
      </div>

      <FloatingChip x="12%" y="8%" rot={-4} dark>
        <span aria-hidden>📨</span> reads, sorts and routes your inbox
      </FloatingChip>
      <FloatingChip x="72%" y="9%" rot={3} delay={1.5} dark>
        <span aria-hidden>🙋</span> asks a person when it isn&rsquo;t sure
      </FloatingChip>
      <FloatingChip x="10%" y="68%" rot={-2} delay={2.5} dark>
        <span aria-hidden>🔒</span> your data stays in your cloud
      </FloatingChip>
      <FloatingChip x="78%" y="68%" rot={4} delay={3.5} dark>
        <span aria-hidden>🧾</span> one fixed price, agreed up front
      </FloatingChip>

      <div className="relative mx-auto mt-10 max-w-[1080px] text-center">
        <Eyebrow tone="glow" className="mb-8">
          Adopt AI — automation for growing teams
        </Eyebrow>

        <h1 className="font-display text-cream text-hero">
          <div>Real automation.</div>
          <EmberText as="div">Real SMB budgets.</EmberText>
        </h1>

        <p className="text-cream-soft text-lead mx-auto mt-9 max-w-[620px]">
          We design, ship, and run AI agents for small and mid-sized businesses. Fixed price. No
          per-seat fees. If the numbers don&rsquo;t work, we tell you before we start.
        </p>

        <div className="mt-11 flex flex-wrap justify-center gap-3.5">
          <Link href="/book">
            <Button variant="primary" size="lg">
              Start a project
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="ghost" dark size="lg">
              See what we build
            </Button>
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <AgentPill label="Fixed-price builds" dark />
          <AgentPill label="$0 per-seat fees" status="queue" dark />
          <AgentPill label="Cancel monthly anytime" dark />
        </div>
      </div>
    </section>
  );
}
