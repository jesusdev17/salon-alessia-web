import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'cream' | 'blush' | 'mauve' | 'outline';
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  cream: 'bg-cream text-espresso',
  blush: 'bg-blush/40 text-espresso',
  mauve: 'bg-mauve/15 text-mauve',
  outline: 'border border-blush text-mauve bg-white/80',
};

export function Badge({
  children,
  variant = 'mauve',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}