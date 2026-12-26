import { Button, EmberText, Eyebrow, siteContact, SiteFooter, SiteNav } from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book a 30-minute working session with Adopt AI.',
};

export default function ContactPage() {
  return (
    <main className="bg-cream text-ink">
      <SiteNav current={null} />
      <section className="px-6 py-32 md:px-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Eyebrow className="mb-5">Talk to us</Eyebrow>
            <h1 className="font-display text-page">
              Tell us about the workflow <EmberText>eating someone&rsquo;s day.</EmberText>
            </h1>
            <p className="text-ink-soft text-lead mt-8 max-w-[480px]">
              A 30-minute call, no deck. If we can&rsquo;t show you the math on how it pays back, we
              won&rsquo;t take the project.
            </p>

            <p className="text-ink-soft text-body mt-12 max-w-[480px]">
              Know what you want to talk about? Pick a time on our calendar and it is confirmed
              straight away.
            </p>
            <Link href="/book" className="mt-5 inline-block">
              <Button variant="dark">Book a call</Button>
            </Link>

            <p className="text-ink-soft text-body mt-10 leading-[1.8]">
              Prefer to write or phone?
              <br />
              <a
                className="text-ink underline underline-offset-4"
                href={`mailto:${siteContact.email}`}
              >
                {siteContact.email}
              </a>
              <br />
              <a className="text-ink underline underline-offset-4" href={siteContact.phoneHref}>
                {siteContact.phone}
              </a>
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
      <SiteFooter dark={false} />
    </main>
  );
}
