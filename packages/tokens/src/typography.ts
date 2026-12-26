/**
 * Adopt AI — typography tokens.
 * Source of truth: the Adopt AI brand guide
 */

export const fontFamilies = {
  display: 'Sora, system-ui, sans-serif',
  body: 'Inter, system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
} as const;

export const fontVariables = {
  display: '--font-display',
  body: '--font-body',
  mono: '--font-mono',
} as const;

/** The narrowest and widest screens (px) between which the headline sizes grow. */
const FLUID = { from: 375, to: 1280 } as const;

/**
 * The nine text sizes from `01-brand-tokens.md`. Nothing is smaller than 13px.
 * `size` is the desktop size and `phone` the phone size, both in px.
 */
export const typeScale = {
  hero: { size: 96, phone: 44, weight: 600, tracking: -0.045, leading: 1 },
  page: { size: 72, phone: 40, weight: 500, tracking: -0.04, leading: 1 },
  section: { size: 48, phone: 34, weight: 500, tracking: -0.035, leading: 1.05 },
  heading: { size: 32, phone: 26, weight: 500, tracking: -0.025, leading: 1.15 },
  subheading: { size: 22, phone: 20, weight: 500, tracking: -0.015, leading: 1.25 },
  lead: { size: 20, phone: 18, weight: 400, tracking: 0, leading: 1.5 },
  body: { size: 17, phone: 17, weight: 400, tracking: 0, leading: 1.6 },
  small: { size: 15, phone: 15, weight: 400, tracking: 0, leading: 1.5 },
  label: { size: 13, phone: 13, weight: 500, tracking: 0.12, leading: 1.4 },
} as const;

export type TypeRole = keyof typeof typeScale;

export const typeRoles = Object.keys(typeScale) as TypeRole[];

/** CSS font size of a role: grows evenly from the phone size to the desktop size. */
export function fluidSize(role: TypeRole): string {
  const { size, phone } = typeScale[role];
  if (size === phone) return `${size}px`;
  const slope = (size - phone) / (FLUID.to - FLUID.from);
  const start = phone - slope * FLUID.from;
  return `clamp(${phone}px, ${start.toFixed(2)}px + ${(slope * 100).toFixed(3)}vw, ${size}px)`;
}
