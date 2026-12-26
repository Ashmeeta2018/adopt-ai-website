import Link from 'next/link';

import { siteContact } from '../contact';
import { cn } from '../utils/cn';

import { BrandMark } from './BrandMark';

const columns = [
  {
    title: 'Services',
    links: [
      ['Workflow agents', '/services#workflow-agents'],
      ['Support routing', '/services#support-routing'],
      ['Document intelligence', '/services#document-intelligence'],
      ['Custom fine-tuning', '/services#fine-tuning'],
      ['Agent operations', '/services#agent-operations'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Contact', '/contact'],
      ['Client portal', '/portal'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Guides', '/resources'],
      ['Blog', '/blog'],
      ['Playbooks', '/resources'],
      ['Pricing', '/pricing'],
    ],
  },
] as const;

interface SiteFooterProps {
  dark?: boolean;
}

export function SiteFooter({ dark = true }: SiteFooterProps) {
  const soft = dark ? 'text-cream-soft' : 'text-ink-soft';
  const line = dark ? 'border-hairline-dark' : 'border-hairline';
  return (
    <footer
      className={cn(
        'font-body border-t px-6 pb-9 pt-20 md:px-14',
        dark ? 'bg-void text-cream' : 'bg-cream text-ink',
        line,
      )}
    >
      <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandMark size={88} stacked dark={dark} />
          <p className={cn('text-small mt-5 max-w-[320px]', soft)}>
            Turn AI into your competitive advantage. We design, ship, and run AI agents for small
            and mid-sized businesses.
          </p>
          <p className={cn('text-small mt-7', soft)}>
            <a href={siteContact.phoneHref}>{siteContact.phone}</a>
          </p>
          <p className={cn('text-small mt-1', soft)}>
            <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a>
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <div
              className={cn(
                'text-label tracking-label mb-3 font-mono font-medium uppercase',
                dark ? 'text-cream' : 'text-ink',
              )}
            >
              {col.title}
            </div>
            <ul className="flex flex-col gap-1.5">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className={cn('text-small', soft)}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className={cn(
          'text-small mt-16 flex flex-wrap justify-between gap-4 border-t pt-6',
          soft,
          line,
        )}
      >
        <div>© 2026 Adopt AI</div>
        <div className="flex gap-7">
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
