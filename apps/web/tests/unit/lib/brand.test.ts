import { colors, typeRoles, typeScale } from '@adopt-ai/tokens';
import { cn } from '@adopt-ai/ui-web';
import { describe, expect, it } from 'vitest';

/** WCAG contrast ratio of two hex colours, from 1 to 21. */
function contrast(a: string, b: string): number {
  const luminance = (hex: string) =>
    [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe('brand guide', () => {
  it.each([
    ['ink', 'cream'],
    ['ink-soft', 'cream'],
    ['accent-deep', 'cream'],
    ['cream', 'void'],
    ['cream-soft', 'void'],
    ['cream-soft', 'ink'],
    ['glow', 'void'],
    ['cream', 'burgundy'],
    ['cream', 'accent-deep'],
  ] as const)('small %s text is readable on %s', (text, surface) => {
    expect(contrast(colors[text], colors[surface])).toBeGreaterThanOrEqual(4.5);
  });

  it('never goes below 13px', () => {
    for (const role of typeRoles) {
      expect(Math.min(typeScale[role].size, typeScale[role].phone)).toBeGreaterThanOrEqual(13);
    }
  });

  it('keeps the text size when a colour is set as well', () => {
    for (const role of typeRoles) {
      expect(cn(`text-${role}`, 'text-ink')).toBe(`text-${role} text-ink`);
    }
    expect(cn('text-label', 'text-body')).toBe('text-body');
  });
});
