import { typeRoles } from '@adopt-ai/tokens';
import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Tell tailwind-merge about our own size names. Without this it takes `text-label` for a
 * colour and drops it as soon as a real colour such as `text-ink` follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: [...typeRoles] }],
      tracking: [{ tracking: ['label'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
