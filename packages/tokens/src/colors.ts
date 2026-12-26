/**
 * Adopt AI — color tokens.
 * Source of truth: the Adopt AI brand guide
 */

export const colors = {
  // Light surfaces
  cream: '#F8F4EE',
  /** Second paragraphs, captions and footers on dark surfaces. */
  'cream-soft': '#B7B2AD',
  paper: '#FFFFFF',

  // Dark surfaces
  ink: '#3D1A0F',
  /** Second paragraphs, captions and footers on light surfaces. */
  'ink-soft': '#6C5047',
  void: '#0F0805',
  obsidian: '#1A0F08',
  smoke: '#241510',

  // Ember accent system (the signature)
  burgundy: '#A82A28',
  /** Small red text on light surfaces, and the end of the button gradient. */
  'accent-deep': '#BF3822',
  /** Large shapes and text of 24px and up. Too light for small text on cream. */
  accent: '#D9462C',
  /** Highlights and section labels on dark surfaces only. */
  glow: '#E67E22',
  amber: '#D6912A',
  gold: '#C68A1F',

  // Status (used in agent pills and alerts)
  success: '#2BAE5C',
  warning: '#D6912A',
  error: '#D9462C',
} as const;

export const hairlines = {
  light: 'rgba(61, 26, 15, 0.12)',
  dark: 'rgba(248, 244, 238, 0.14)',
} as const;

/** The 5-stop ember gradient — used on the logo and headline text. */
export const emberStops = [
  colors.burgundy,
  colors.accent,
  colors.glow,
  colors.amber,
  colors.gold,
] as const;

/** Buttons and badges: cream text stays readable across the whole width. */
export const ctaGradient = `linear-gradient(90deg, ${colors.burgundy}, ${colors['accent-deep']})`;

export const emberGradient = (angle = '90deg') =>
  `linear-gradient(${angle}, ${emberStops.join(', ')})`;

export type Color = keyof typeof colors;
