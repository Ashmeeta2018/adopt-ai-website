import { cn } from '../utils/cn';

interface MetricProps {
  value: string | number;
  label: string;
  accent?: boolean;
  dark?: boolean;
}

export function Metric({ value, label, accent = false, dark = false }: MetricProps) {
  return (
    <div>
      <div
        className={cn(
          'font-display text-section font-semibold leading-none',
          accent ? 'bg-ember bg-clip-text text-transparent' : dark ? 'text-cream' : 'text-ink',
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          'text-label tracking-label mt-2.5 font-mono font-medium uppercase',
          dark ? 'text-cream-soft' : 'text-ink-soft',
        )}
      >
        {label}
      </div>
    </div>
  );
}
