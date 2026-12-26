import { Button, EmberText, Eyebrow, SiteFooter, SiteNav } from '@adopt-ai/ui-web';
import Link from 'next/link';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Five disciplines, one delivery team that stays on the pager.',
};

const services = [
  {
    num: '01',
    id: 'workflow-agents',
    name: 'Workflow Agents',
    price: 'From $2,400 · 2–3 weeks',
    bullets: [
      'One workflow, one agent, integrated with the tools your team already uses',
      'Confidence gating with explicit Slack escalation on uncertainty',
      'Plain-English runbook your team owns after hand-off',
      '90 days of us on the pager included',
    ],
  },
  {
    num: '02',
    id: 'document-intelligence',
    name: 'Document & Invoice Intelligence',
    price: 'From $3,600 · 3–4 weeks',
    bullets: [
      'Extracts line items from PDFs, scans, and emailed invoices',
      'Posts straight to QuickBooks, NetSuite, or your ledger of record',
      'Audit trail per invoice — every field traceable to the source',
      'Edge-case review queue so weird vendors do not stop your close',
    ],
  },
  {
    num: '03',
    id: 'support-routing',
    name: 'Customer Support Router',
    price: 'From $2,800 · 3 weeks',
    bullets: [
      'Reads incoming tickets and routes them to the right human or system',
      'Drafts first-response replies in your tone, never auto-sends',
      'Flags urgent tickets so they get answered first',
      'Plugs into Zendesk, Intercom, Help Scout, or just an inbox',
    ],
  },
  {
    num: '04',
    id: 'fine-tuning',
    name: 'Custom Model Fine-tuning',
    price: 'From $12,000 · 8–10 weeks',
    bullets: [
      'For when an off-the-shelf model is not enough',
      'We curate the dataset, run the fine-tunes, deliver the model',
      'Deployed into your account, never on shared infrastructure',
      'A real benchmark on your data before we declare it done',
    ],
  },
  {
    num: '05',
    id: 'agent-operations',
    name: 'Agent Operations',
    price: 'From $149 / mo · Continuous',
    bullets: [
      'We watch the dashboards, you keep shipping',
      'Drift detection on confidence, accuracy, latency',
      'Monthly written report — outcomes, costs, fixes',
      'On-call rotation, real humans, real pager',
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-cream text-ink">
      <SiteNav current="services" />
      <section className="relative px-6 py-32 md:px-14">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow className="mb-5">Services</Eyebrow>
          <h1 className="font-display text-page max-w-[1080px]">
            Five disciplines, one delivery team that <EmberText>stays on the pager.</EmberText>
          </h1>
          <p className="text-ink-soft text-lead mt-8 max-w-[640px]">
            Each engagement starts with a two-week scoping sprint, ships in 4–8 weeks, then ninety
            days of co-operation before hand-off. Fixed-price.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section
          key={s.num}
          id={s.id}
          // The scroll margin keeps the heading clear of the sticky menu when a link jumps here.
          className={`scroll-mt-24 px-6 py-20 md:px-14 ${i % 2 === 0 ? 'bg-paper' : 'bg-cream'}`}
        >
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr_1fr]">
            <div>
              <div className="text-label text-accent-deep tracking-label font-mono font-medium uppercase">
                {s.num}
              </div>
              <h2 className="font-display text-heading mt-3">{s.name}</h2>
            </div>
            <ul className="text-ink-soft text-body space-y-3">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="bg-accent mt-3 h-1 w-3 shrink-0 rounded-full" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="text-label text-ink-soft tracking-label font-mono font-medium uppercase">
                {s.price}
              </div>
              <Link href="/book">
                <Button variant="dark">Discuss this</Button>
              </Link>
            </div>
          </div>
        </section>
      ))}

      <SiteFooter dark={false} />
    </main>
  );
}
