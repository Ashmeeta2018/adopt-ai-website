import { cn } from '../utils/cn';

import type { CSSProperties, ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
  /** Tone — `accent` is for light surfaces; use `glow` on dark ones. */
  tone?: 'accent' | 'glow' | 'ink' | 'cream' | 'muted';
  className?: string;
  style?: CSSProperties;
}

const toneClasses = {
  accent: 'text-accent-deep',
  glow: 'text-glow',
  ink: 'text-ink',
  cream: 'text-cream',
  muted: 'text-ink-soft',
} as const;

export function Eyebrow({ children, tone = 'accent', className, style }: EyebrowProps) {
  return (
    <div
      className={cn(
        'text-label tracking-label text-balance font-mono font-medium uppercase',
        toneClasses[tone],
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}
