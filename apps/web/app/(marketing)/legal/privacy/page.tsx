import { siteContact } from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this website collects, why, and how to have it removed.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="December 25, 2026">
      <p>
        This page covers the Adopt AI website and client portal. Work we do for a client is covered
        by the agreement we sign with that client.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Messages you send us.</strong> The contact form stores your name, work email,
          company, the type of project you picked and what you write about your workflow, and emails
          us a copy.
        </li>
        <li>
          <strong>Calls you book.</strong> The calendar on the booking page is run by Cal.com. The
          details you enter there go to Cal.com and to us, and Cal.com’s own privacy policy applies
          to its part.
        </li>
        <li>
          <strong>Client portal accounts.</strong> If you are a client with portal access, we store
          your name, email address and organisation.
        </li>
        <li>
          <strong>Technical data.</strong> Like any website, our servers see the address your
          connection comes from. We use it to block repeated form submissions and to keep the site
          running.
        </li>
      </ul>

      <h2>What we use it for</h2>
      <p>
        To answer you, to prepare for the call you booked, and to run the portal. We do not sell
        your details, and we do not add you to a mailing list because you wrote to us.
      </p>

      <h2>Cookies</h2>
      <p>
        One cookie remembers your choice in the cookie notice for a year. If you sign in to the
        client portal, others keep you signed in. This site has no advertising or analytics cookies
        today. The booking calendar may set its own.
      </p>

      <h2>Who else handles it</h2>
      <p>
        The site runs on Vercel, its database is hosted by Neon, contact messages and sign-in emails
        are sent through Resend, our mailbox is with Google, and bookings are handled by Cal.com.
        They process data on our behalf to provide those services.
      </p>

      <h2>Seeing, correcting or deleting your details</h2>
      <p>
        We keep messages for as long as we need them to deal with your request. You can ask us to
        show you, correct or delete what we hold about you at any time: write to{' '}
        <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a> or use the{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
