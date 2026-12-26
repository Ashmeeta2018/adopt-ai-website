import { connection } from 'next/server';

import { Providers } from './providers';

import type { Metadata, Viewport } from 'next';

import { fontVars } from '@/lib/fonts';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Adopt AI — Real automation. Real SMB budgets.',
    template: '%s · Adopt AI',
  },
  description:
    'We design, ship, and run AI agents for small and mid-sized businesses. Fixed price. No per-seat fees.',
  openGraph: {
    type: 'website',
    siteName: 'Adopt AI',
    url: '/',
    title: 'Adopt AI',
    description:
      'We design, ship, and run AI agents for small and mid-sized businesses. Fixed price. No per-seat fees.',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0F0805',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Render per request, so the CSP nonce from proxy.ts reaches the script tags.
  await connection();

  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
