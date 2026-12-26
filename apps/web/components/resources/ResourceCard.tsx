import Link from 'next/link';

import type { ResourceSummary } from '@/lib/resources';

interface ResourceCardProps {
  resource: ResourceSummary;
  /** 'default' shows the full card. 'compact' is for sidebar lists. */
  variant?: 'default' | 'compact' | 'featured';
}

export function ResourceCard({ resource, variant = 'default' }: ResourceCardProps) {
  if (variant === 'compact') {
    return (
      <Link href={`/resources/${resource.slug}`} className="group block py-4">
        <div className="text-label tracking-label text-accent-deep font-mono font-medium uppercase">
          {resource.type} · {resource.format}
        </div>
        <h3 className="font-display group-hover:text-accent-deep text-subheading mt-2 transition-colors duration-150">
          {resource.title}
        </h3>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="border-hairline-dark bg-void text-cream rounded-3xl border p-12">
        <div className="text-label text-glow tracking-label mb-5 font-mono font-medium uppercase">
          Featured · {resource.type} · {resource.format}
        </div>
        <h2 className="font-display text-section">{resource.title}</h2>
        <p className="text-cream-soft text-body mt-6 max-w-[460px]">{resource.dek}</p>
        <div className="mt-10">
          <Link href={`/resources/${resource.slug}`}>
            <span className="bg-ember-cta font-display shadow-cta text-small text-cream inline-flex items-center gap-2 rounded-full px-[18px] py-[12px] font-medium transition-transform duration-150 hover:scale-[1.02]">
              {resource.downloadLabel ?? resource.externalLabel ?? 'Read the resource'} →
            </span>
          </Link>
        </div>
      </article>
    );
  }

  // Default grid card
  return (
    <article className="border-hairline bg-paper group relative flex min-h-[220px] flex-col rounded-2xl border p-6">
      <div className="text-label tracking-label text-accent-deep font-mono font-medium uppercase">
        {resource.type}
      </div>
      <h3 className="font-display group-hover:text-accent-deep text-subheading mt-3 transition-colors duration-150">
        {resource.title}
      </h3>
      <p className="text-ink-soft text-small mt-2 flex-1">{resource.dek}</p>
      <div className="text-label text-ink-soft tracking-label mt-5 flex items-center justify-between font-mono font-medium uppercase">
        <span>{resource.format}</span>
        <Link href={`/resources/${resource.slug}`} className="text-accent-deep">
          Read →
        </Link>
      </div>
    </article>
  );
}
