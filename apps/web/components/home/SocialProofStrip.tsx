import { Eyebrow } from '@adopt-ai/ui-web';

const phrases = [
  'Growing teams of 12–240 people',
  'One workflow at a time',
  'Logistics · healthcare · finops · e-commerce',
] as const;

export function SocialProofStrip() {
  return (
    <div className="border-hairline-dark border-y px-6 py-10 md:px-14">
      <div className="font-display text-cream-soft text-small mx-auto flex max-w-[1080px] flex-wrap items-center justify-center gap-x-10 gap-y-3">
        <Eyebrow tone="glow">Built for</Eyebrow>
        {phrases.map((p, i) => (
          <span key={p} className="flex items-center gap-x-10">
            {i > 0 && <span aria-hidden className="bg-hairline-dark hidden h-3 w-px xl:block" />}
            <span>{p}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
