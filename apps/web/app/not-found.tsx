import { Button, EmberText, SiteFooter, SiteNav } from '@adopt-ai/ui-web';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="bg-cream text-ink">
      <SiteNav current={null} />
      <section className="px-6 py-40 text-center md:px-14">
        <h1 className="font-display text-page">
          <EmberText>Lost the trail.</EmberText>
        </h1>
        <p className="text-ink-soft text-body mx-auto mt-8 max-w-[460px]">
          The page you&rsquo;re after either moved, never existed, or is still on the way. Try the
          home page.
        </p>
        <div className="mt-10">
          <Link href="/">
            <Button variant="primary">Take me home</Button>
          </Link>
        </div>
      </section>
      <SiteFooter dark={false} />
    </main>
  );
}
