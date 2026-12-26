/**
 * @adopt-ai/tokens
 * Single source of truth for Adopt AI design tokens. Consumed by both
 * apps/web (via tailwind-preset) and apps/mobile (via native StyleSheet map).
 *
 * Source: the Adopt AI brand guide
 */

export * from './colors';
export * from './typography';
export * from './spacing';

import { colors, ctaGradient, emberGradient, emberStops, hairlines } from './colors';
import { containers, motion, pagePadding, radii, shadows, spacing } from './spacing';
import { fontFamilies, fontVariables, typeScale } from './typography';

export const tokens = {
  colors,
  hairlines,
  emberStops,
  emberGradient,
  ctaGradient,
  fontFamilies,
  fontVariables,
  typeScale,
  spacing,
  pagePadding,
  radii,
  shadows,
  motion,
  containers,
} as const;

export type Tokens = typeof tokens;
