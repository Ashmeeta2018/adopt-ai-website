import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import type { ResourceType } from '@/lib/resources';

import {
  getAllResourceSummaries,
  getAllResources,
  getRelatedResources,
  getResource,
} from '@/lib/resources';

// ── getAllResources ────────────────────────────────────────────
describe('getAllResources', () => {
  it('returns all 8 seed resources', () => {
    expect(getAllResources()).toHaveLength(8);
  });

  it('returns resources sorted by date descending', () => {
    const resources = getAllResources();
    for (let i = 1; i < resources.length; i++) {
      const prev = new Date(resources[i - 1]!.date).getTime();
      const curr = new Date(resources[i]!.date).getTime();
      expect(prev).toBeGreaterThanOrEqual(curr);
    }
  });

  it('every resource has required frontmatter fields', () => {
    const validTypes: ResourceType[] = [
      'Whitepaper',
      'Playbook',
      'Template',
      'Talk',
      'Code',
      'Guide',
    ];
    for (const r of getAllResources()) {
      expect(r.slug, `${r.slug} missing slug`).toBeTruthy();
      expect(r.title, `${r.slug} missing title`).toBeTruthy();
      expect(r.date, `${r.slug} missing date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(validTypes, `${r.slug} has invalid type "${r.type}"`).toContain(r.type);
      expect(r.dek, `${r.slug} missing dek`).toBeTruthy();
      expect(r.format, `${r.slug} missing format`).toBeTruthy();
    }
  });

  it('every resource has non-empty MDX content', () => {
    for (const r of getAllResources()) {
      expect(r.content.trim().length, `${r.slug} has empty content`).toBeGreaterThan(200);
    }
  });

  it('exactly one resource is marked as featured', () => {
    const featured = getAllResources().filter((r) => r.featured);
    expect(featured).toHaveLength(1);
  });

  it('every resource type in use is represented', () => {
    const types = new Set(getAllResources().map((r) => r.type));
    expect(types).toContain('Playbook');
    expect(types).toContain('Template');
    expect(types).toContain('Guide');
  });
});

// ── getAllResourceSummaries ───────────────────────────────────
describe('getAllResourceSummaries', () => {
  it('returns the same count as getAllResources', () => {
    expect(getAllResourceSummaries()).toHaveLength(getAllResources().length);
  });

  it('does not include the raw MDX content', () => {
    for (const summary of getAllResourceSummaries()) {
      expect(Object.keys(summary)).not.toContain('content');
    }
  });
});

// ── getResource ───────────────────────────────────────────────
describe('getResource', () => {
  it('returns the production-agent-playbook as the featured resource', () => {
    const r = getResource('production-agent-playbook');
    expect(r).toBeDefined();
    expect(r?.featured).toBe(true);
    expect(r?.type).toBe('Playbook');
  });

  it('returns undefined for an unknown slug', () => {
    expect(getResource('not-a-real-resource')).toBeUndefined();
  });

  it('all 8 slugs resolve', () => {
    const slugs = [
      'production-agent-playbook',
      'designing-human-review-layer',
      'discovery-script',
      'eval-suites',
      'buy-vs-build',
      'fine-tuning-for-tone',
      'owning-model-weights',
      'audit-log-guide',
    ];
    for (const slug of slugs) {
      expect(getResource(slug), `${slug} should resolve`).toBeDefined();
    }
  });

  it('every offered download exists in public/', () => {
    for (const r of getAllResources()) {
      if (r.downloadUrl) {
        const file = path.join(process.cwd(), 'public', r.downloadUrl);
        expect(fs.existsSync(file), `${r.slug} offers a missing file`).toBe(true);
      }
    }
  });

  it('includes raw MDX content', () => {
    const r = getResource('eval-suites');
    expect(r?.content).toContain('confidence');
  });
});

// ── getRelatedResources ───────────────────────────────────────
describe('getRelatedResources', () => {
  it('excludes the current resource from related', () => {
    const related = getRelatedResources('production-agent-playbook', 3);
    expect(related.map((r) => r.slug)).not.toContain('production-agent-playbook');
  });

  it('respects the limit', () => {
    expect(getRelatedResources('production-agent-playbook', 2)).toHaveLength(2);
    expect(getRelatedResources('production-agent-playbook', 5)).toHaveLength(5);
  });

  it('never returns more than (total - 1) resources', () => {
    const total = getAllResources().length;
    const related = getRelatedResources('production-agent-playbook', 100);
    expect(related.length).toBeLessThanOrEqual(total - 1);
  });
});
