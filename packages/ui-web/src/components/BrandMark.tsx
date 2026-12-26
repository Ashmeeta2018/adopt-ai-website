import { cn } from '../utils/cn';

import type { CSSProperties } from 'react';

/** Width of the mark divided by its height. */
const MARK_RATIO = 524 / 527;

interface BrandMarkProps {
  /** Height of the mark in px. Keep it at 48 or more: the circuit lines close up below that. */
  size?: number;
  /** Show the "ADOPT AI" name beside the mark, or below it when stacked. */
  withType?: boolean;
  /** True on dark surfaces — adjusts the colour of the name and of the mono mark. */
  dark?: boolean;
  /** Use the one-colour version (no gradient): cream when `dark`, ink otherwise. */
  mono?: boolean;
  /** Main logo: the name below the mark. The default is the wide logo, for menus. */
  stacked?: boolean;
  /** Path prefix where the logo files live. Defaults to `/brand`. */
  assetBase?: string;
  className?: string;
  style?: CSSProperties;
}

export function BrandMark({
  size = 56,
  withType = true,
  dark = false,
  mono = false,
  stacked = false,
  assetBase = '/brand',
  className,
  style,
}: BrandMarkProps) {
  const src = mono
    ? `${assetBase}/${dark ? 'adopt-ai-mark-cream.svg' : 'adopt-ai-mark-ink.svg'}`
    : `${assetBase}/adopt-ai-mark.svg`;

  return (
    <div
      className={cn('inline-flex items-center', stacked && 'flex-col', className)}
      style={{ gap: size * (stacked ? 0.1 : 0.21), ...style }}
      // Mark and name together are one picture, read out once.
      {...(withType && { role: 'img', 'aria-label': 'Adopt AI' })}
    >
      <img
        src={src}
        alt={withType ? '' : 'Adopt AI'}
        width={Math.round(size * MARK_RATIO)}
        height={size}
        draggable={false}
        className="block select-none"
      />
      {withType && (
        <div
          className={cn(
            'font-display whitespace-nowrap font-bold leading-none tracking-[0.03em]',
            dark ? 'text-cream' : 'text-ink',
          )}
          style={{ fontSize: size * (stacked ? 0.19 : 0.39) }}
        >
          ADOPT{' '}
          <span
            className={cn(
              !mono && 'bg-linear-to-r bg-clip-text text-transparent',
              !mono && (dark ? 'from-accent to-glow' : 'from-burgundy to-accent'),
            )}
          >
            AI
          </span>
        </div>
      )}
    </div>
  );
}
