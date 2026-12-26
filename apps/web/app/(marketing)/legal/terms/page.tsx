import { siteContact } from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms for using this website.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="December 25, 2026">
      <p>These terms cover this website. By using it you agree to them.</p>

      <h2>Projects have their own agreement</h2>
      <p>
        Prices, timelines and descriptions here explain how we work. They are not a binding offer. A
        project starts only when we have both agreed its scope and price in writing, and that
        agreement is what counts.
      </p>

      <h2>Articles and guides</h2>
      <p>
        The articles, guides and code examples are general information. Examples and the numbers in
        them are illustrations, not results we promise. They are not legal, financial or compliance
        advice. Test anything you take from them before you rely on it.
      </p>

      <h2>Using the site</h2>
      <p>
        Please don&rsquo;t try to break into the site or the client portal, overload them, or send
        other people&rsquo;s confidential information through the contact form.
      </p>

      <h2>Our content</h2>
      <p>
        The Adopt AI name, logo and texts belong to us. You are welcome to link to any page and to
        quote from it with a link back.
      </p>

      <h2>Links and availability</h2>
      <p>
        We link to services run by others, such as the booking calendar, and are not responsible for
        them. We try to keep the site available and correct but can&rsquo;t guarantee either.
      </p>

      <h2>Changes and questions</h2>
      <p>
        If we change these terms, we update the date at the top. Questions are welcome at{' '}
        <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a> or through the{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
