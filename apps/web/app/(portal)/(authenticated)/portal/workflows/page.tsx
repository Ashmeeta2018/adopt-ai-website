'use client';

import { Eyebrow, GlassCard } from '@adopt-ai/ui-web';
import Link from 'next/link';

import { trpc } from '@/lib/trpc/client';

const STATUS_DOT: Record<string, string> = {
  ACTIVE: 'bg-success',
  DRAFT: 'bg-amber',
  PAUSED: 'bg-cream/30',
  ARCHIVED: 'bg-cream/20',
};

// Fixed diagram nodes — same shape for every workflow card.
const DIAGRAM_NODES = ['trigger', 'agent', 'condition', 'agent', 'output'] as const;

function nodeClass(kind: string): string {
  if (kind === 'agent') return 'bg-accent/10 text-glow';
  if (kind === 'trigger') return 'bg-success/10 text-success';
  if (kind === 'condition') return 'bg-amber/10 text-amber';
  return 'bg-cream/5 text-cream-soft';
}

export default function WorkflowsPage() {
  const { data: workflows, isLoading } = trpc.workflows.list.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="border-accent h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
      </div>
    );
  }

  if (!workflows) return null;

  return (
    <div className="space-y-8">
      <div>
        <Eyebrow tone="cream">
          {workflows.length} workflow{workflows.length !== 1 ? 's' : ''}
        </Eyebrow>
        <h1 className="font-display text-cream text-heading mt-2 font-semibold">Workflows</h1>
      </div>

      {workflows.length === 0 && (
        <div className="border-hairline-dark rounded-xl border border-dashed py-16 text-center">
          <p className="font-body text-cream-soft text-small">No workflows yet.</p>
          <p className="text-cream-soft text-small mt-1">
            Workflows appear here once your first project is configured.
          </p>
        </div>
      )}

      <div className="grid gap-4">
        {workflows.map((wf) => {
          const nodeCount = Array.isArray(wf.nodesJson) ? wf.nodesJson.length : 0;

          return (
            <Link key={wf.id} href={`/portal/workflows/${wf.id}`} className="block">
              <GlassCard variant="dark">
                <div className="hover:bg-cream/3 p-6 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="bg-cream/10 flex h-10 w-10 items-center justify-center rounded-lg">
                        <span className="text-cream text-label font-mono">⑂</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-display text-cream text-body font-semibold">
                            {wf.name}
                          </h3>
                          <div className="flex items-center gap-1.5">
                            <div
                              className={`h-2 w-2 rounded-full ${STATUS_DOT[wf.status] ?? 'bg-cream/20'}`}
                            />
                            <span className="text-cream-soft text-label tracking-label font-mono font-medium uppercase">
                              {wf.status.toLowerCase()}
                            </span>
                          </div>
                        </div>
                        {wf.description && (
                          <p className="font-body text-cream-soft text-small mt-0.5">
                            {wf.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-8 text-right">
                      <div>
                        <p className="text-cream text-small font-mono font-medium">v{wf.version}</p>
                        <p className="text-cream-soft text-label tracking-label font-mono font-medium uppercase">
                          version
                        </p>
                      </div>
                      <div>
                        <p className="text-cream text-small font-mono font-medium">{nodeCount}</p>
                        <p className="text-cream-soft text-label tracking-label font-mono font-medium uppercase">
                          nodes
                        </p>
                      </div>
                      <div>
                        <p className="text-cream text-small font-mono font-medium">
                          {wf._count.agents}
                        </p>
                        <p className="text-cream-soft text-label tracking-label font-mono font-medium uppercase">
                          agents
                        </p>
                      </div>
                      <div>
                        <p className="text-cream text-small font-mono font-medium capitalize">
                          {wf.trigger.toLowerCase()}
                        </p>
                        <p className="text-cream-soft text-label tracking-label font-mono font-medium uppercase">
                          trigger
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mini workflow diagram */}
                  <div className="bg-cream/4 mt-4 flex items-center gap-2 rounded-lg p-3">
                    {DIAGRAM_NODES.map((kind, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div
                          className={`text-label tracking-label rounded-md px-2.5 py-1 font-mono font-medium uppercase ${nodeClass(kind)}`}
                        >
                          {kind}
                        </div>
                        {i < DIAGRAM_NODES.length - 1 && <span className="text-cream-soft">→</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
