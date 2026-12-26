/**
 * Tailwind preset consumed by apps/web/tailwind.config.ts.
 * Keeps every hex / size / timing inside packages/tokens.
 */

import { colors, ctaGradient, emberGradient, hairlines } from './colors';
import { radii, shadows, spacing } from './spacing';
import { fluidSize, typeRoles, typeScale } from './typography';

import type { Config } from 'tailwindcss';

const px = (n: number) => `${n}px`;

/**
 * `text-hero` … `text-label`. Headlines carry their own weight and letter spacing;
 * reading text and labels leave both to the element, so bold text stays bold.
 */
const fontSizeMap = Object.fromEntries(
  typeRoles.map((role) => {
    const { leading, tracking, weight } = typeScale[role];
    const headline = tracking < 0;
    return [
      role,
      [
        fluidSize(role),
        {
          lineHeight: String(leading),
          ...(headline && { letterSpacing: `${tracking}em`, fontWeight: String(weight) }),
        },
      ],
    ];
  }),
) as Config['theme'] extends infer T ? (T extends { fontSize?: infer F } ? F : never) : never;

export const adoptAiPreset = {
  darkMode: 'class',
  content: [],
  theme: {
    extend: {
      colors: {
        ...colors,
        hairline: hairlines.light,
        'hairline-dark': hairlines.dark,
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: fontSizeMap,
      letterSpacing: { label: `${typeScale.label.tracking}em` },
      spacing: Object.fromEntries(Object.entries(spacing).map(([k, v]) => [k, px(v)])),
      borderRadius: Object.fromEntries(
        Object.entries(radii).map(([k, v]) => [k, k === 'full' ? '9999px' : px(v)]),
      ),
      boxShadow: {
        'card-light': shadows.cardLight,
        'card-dark': shadows.cardDark,
        cta: shadows.cta,
        mark: shadows.mark,
      },
      backgroundImage: {
        ember: emberGradient(),
        'ember-cta': ctaGradient,
      },
      keyframes: {
        ringSpin: {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        chipFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        orbDrift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(40px, -30px)' },
        },
        agentPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'ring-spin': 'ringSpin 60s linear infinite',
        'ring-spin-reverse': 'ringSpin 80s linear infinite reverse',
        'chip-float': 'chipFloat 7s ease-in-out infinite alternate',
        'orb-drift': 'orbDrift 34s ease-in-out infinite alternate',
        'agent-pulse': 'agentPulse 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Partial<Config>;
