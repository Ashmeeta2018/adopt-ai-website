import {
  AmbientOrbs,
  BrandMark,
  EmberText,
  Eyebrow,
  Hairline,
  NeuralMesh,
  SiteFooter,
  SiteNav,
} from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

import { PostMeta } from '@/components/blog/PostMeta';
import { getAllPostSummaries } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Field notes on building and running AI agents.',
};

export default function BlogPage() {
  const posts = getAllPostSummaries();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const recent = posts.filter((p) => p.slug !== featured?.slug).slice(0, 5);

  return (
    <main className="bg-cream text-ink">
      <SiteNav current="blog" />

      <section className="px-6 pb-8 pt-24 md:px-14">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow className="mb-4">Field notes</Eyebrow>
          <h1 className="font-display text-page max-w-[1100px]">
            Engineering notes, pricing, and the occasional <EmberText>hot take</EmberText>.
          </h1>
        </div>
      </section>

      <section className="px-6 pb-32 pt-10 md:px-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-9 lg:grid-cols-[1.5fr_1fr]">
          {/* Featured post */}
          {featured && (
            <article>
              <Link href={`/blog/${featured.slug}`} className="group block">
                <div
                  className="relative overflow-hidden rounded-[18px]"
                  style={{ aspectRatio: '16 / 9' }}
                >
                  <div className="bg-ember-cta absolute inset-0" />
                  <NeuralMesh dark style={{ position: 'absolute', inset: 0, opacity: 0.35 }} />
                  <AmbientOrbs intensity={0.7} dark />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BrandMark size={80} withType={false} mono dark />
                  </div>
                </div>

                <PostMeta
                  date={featured.date}
                  category={featured.category}
                  readMinutes={featured.readMinutes}
                  className="mb-3 mt-6"
                />
                <h2 className="font-display group-hover:text-accent-deep text-section transition-colors duration-150">
                  {featured.title}
                </h2>
                <p className="text-ink-soft text-body mt-4 max-w-[660px]">{featured.dek}</p>
              </Link>
            </article>
          )}

          {/* Recent posts sidebar */}
          <aside>
            <Eyebrow className="mb-5">Recent</Eyebrow>
            {recent.map((post, i) => (
              <div key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block py-5">
                  <PostMeta
                    date={post.date}
                    category={post.category}
                    readMinutes={post.readMinutes}
                    className="mb-2"
                  />
                  <h3 className="font-display group-hover:text-accent-deep text-subheading transition-colors duration-150">
                    {post.title}
                  </h3>
                </Link>
                {i < recent.length - 1 && <Hairline />}
              </div>
            ))}
          </aside>
        </div>
      </section>

      <SiteFooter dark={false} />
    </main>
  );
}
