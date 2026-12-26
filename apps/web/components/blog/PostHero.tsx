import { AmbientOrbs, BrandMark, NeuralMesh } from '@adopt-ai/ui-web';

import { PostMeta } from './PostMeta';

import type { PostFrontmatter } from '@/lib/blog';

interface PostHeroProps extends PostFrontmatter {
  /** Omit the hero image (e.g. when a custom image exists). */
  hideImage?: boolean;
}

export function PostHero({
  title,
  date,
  category,
  readMinutes,
  dek,
  hideImage = false,
}: PostHeroProps) {
  return (
    <header className="px-6 pb-16 pt-24 md:px-14">
      <div className="mx-auto max-w-[840px]">
        <PostMeta date={date} category={category} readMinutes={readMinutes} className="mb-5" />
        <h1 className="font-display text-ink text-section">{title}</h1>
        <p className="text-ink-soft text-lead mt-7 max-w-[640px]">{dek}</p>
      </div>

      {!hideImage && (
        <div
          className="relative mx-auto mt-14 max-w-[1280px] overflow-hidden rounded-3xl"
          style={{ aspectRatio: '16 / 7' }}
        >
          {/* Ember gradient hero image — matches the blog listing card style */}
          <div className="bg-ember-cta absolute inset-0" />
          <NeuralMesh dark style={{ position: 'absolute', inset: 0, opacity: 0.35 }} />
          <AmbientOrbs intensity={0.8} dark />
          <div className="absolute inset-0 flex items-center justify-center">
            <BrandMark size={80} withType={false} mono dark />
          </div>
          {/* Chrome label matching the case study treatment */}
          <div className="text-label text-cream tracking-label absolute bottom-6 left-6 hidden font-mono font-medium uppercase sm:block">
            {category} · Adopt AI field notes
          </div>
        </div>
      )}
    </header>
  );
}
