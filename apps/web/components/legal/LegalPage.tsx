import { Eyebrow, SiteFooter, SiteNav } from '@adopt-ai/ui-web';

interface LegalPageProps {
  title: string;
  updated: string;
  children: React.ReactNode;
}

/** Plain text page used by /legal/privacy and /legal/terms. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <main className="bg-cream text-ink">
      <SiteNav current={null} />
      <section className="px-6 py-24 md:px-14">
        <div className="mx-auto max-w-[760px]">
          <Eyebrow className="mb-5">Last updated {updated}</Eyebrow>
          <h1 className="font-display text-section">{title}</h1>
          <article className="prose mt-12 max-w-none">{children}</article>
        </div>
      </section>
      <SiteFooter dark={false} />
    </main>
  );
}
