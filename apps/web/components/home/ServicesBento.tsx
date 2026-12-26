import { Button, EmberText, Eyebrow } from '@adopt-ai/ui-web';
import Link from 'next/link';

interface Tile {
  span: string;
  bg: 'ember' | 'obsidian' | 'smoke';
  eyebrow?: string;
  title: string;
  sub?: string;
  meta?: string;
}

const tiles: Tile[] = [
  {
    span: 'lg:col-span-3 lg:row-span-2',
    bg: 'ember',
    eyebrow: 'A good first project',
    title:
      'An agent that reads your inbox like a senior ops lead — and routes it where it belongs.',
    meta: 'Spark · from $2,400 · 2 weeks',
  },
  {
    span: 'lg:col-span-3',
    bg: 'obsidian',
    title: 'Invoice & document extraction',
    sub: 'Posts straight to QuickBooks / NetSuite',
  },
  {
    span: 'lg:col-span-3',
    bg: 'obsidian',
    title: 'Custom AI on your data',
    sub: 'Trained on your tone, your edge cases',
  },
  {
    span: 'lg:col-span-3',
    bg: 'smoke',
    title: 'Quality checks',
    sub: 'Tested before launch',
  },
  {
    span: 'lg:col-span-3',
    bg: 'obsidian',
    title: 'Customer support triage',
    sub: 'Drafts the reply, a person sends it',
  },
];

const bgClasses: Record<Tile['bg'], string> = {
  ember: 'bg-ember-cta text-cream shadow-cta border border-[rgba(255,255,255,0.08)]',
  obsidian: 'bg-obsidian text-cream border border-hairline-dark',
  smoke: 'bg-smoke text-cream border border-hairline-dark',
};

export function ServicesBento() {
  return (
    <section className="px-6 py-32 md:px-14">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow tone="glow" className="mb-5">
              What we build
            </Eyebrow>
            <h2 className="font-display text-cream text-section">
              Five workflows. <EmberText as="span">One small studio.</EmberText>
            </h2>
            <p className="text-cream-soft text-body mt-6 max-w-[560px]">
              Pick one workflow eating most of someone&rsquo;s day. We design the agent, connect it
              to the tools you already use, and stay on it for the first 90 days.
            </p>
          </div>
          <Link href="/services" className="shrink-0">
            <Button variant="ghost" dark>
              See all services
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:auto-rows-[minmax(180px,auto)] lg:grid-cols-6">
          {tiles.map((tile, i) => (
            <article
              key={i}
              className={`relative flex flex-col justify-between gap-4 rounded-2xl p-7 ${tile.span} ${bgClasses[tile.bg]}`}
            >
              {tile.eyebrow && (
                <div className="text-label text-cream tracking-label font-mono font-medium uppercase">
                  {tile.eyebrow}
                </div>
              )}
              <div
                className={`font-display ${tile.bg === 'ember' ? 'text-section' : 'text-heading'}`}
              >
                {tile.title}
              </div>
              {tile.sub && <p className="text-cream-soft text-small mt-2">{tile.sub}</p>}
              {tile.meta && (
                <div className="text-label text-cream tracking-label font-mono font-medium uppercase">
                  {tile.meta}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
