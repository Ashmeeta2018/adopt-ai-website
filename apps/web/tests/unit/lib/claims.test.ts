/**
 * Guards the public site against statements nothing backs up: customers that do
 * not exist, certifications we do not hold, results nobody measured, and contact
 * details on domains we do not own. Remove an entry only once it is true.
 */
import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

const WEB = process.cwd();
const ROOTS = [
  path.join(WEB, 'app'),
  path.join(WEB, 'components'),
  path.join(WEB, 'content'),
  path.join(WEB, 'lib'),
  path.join(WEB, '../../packages/ui-web/src'),
  path.join(WEB, '../mobile/app'),
];

const UNPROVEN: [string, RegExp][] = [
  ['invented customers', /apex (regional|logistics|intake)|harlow|\bmaya\b/i],
  ['certifications', /SOC 2 Type II|our (SOC 2|ISO 27001|certification)|ISO 27001 ·|· HIPAA/i],
  ['live customer counts', /\d+ SMB (ops )?teams/i],
  [
    'measured results',
    /avg payback|average \w+ pays back|most projects pay back|hrs\/wk saved|by 80%/i,
  ],
  ['addresses we do not own', /adoptai\.com|adopt-ai\.net|@adoptai\/|github\.com\/adoptai/i],
  ['placeholder contact details', /\(555\)|watch\?v=placeholder/i],
];

const files = ROOTS.flatMap((root) =>
  fs
    .readdirSync(root, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(tsx?|mdx)$/.test(f))
    .map((f) => path.join(root, f)),
);

describe('public claims', () => {
  it('finds files to check', () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it.each(UNPROVEN)('has no %s', (_label, pattern) => {
    const hits = files.filter((f) => pattern.test(fs.readFileSync(f, 'utf8')));
    expect(hits.map((f) => path.relative(WEB, f))).toEqual([]);
  });
});
