import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'category';
  className?: string;
  bgColor?: string;
  textColor?: string;
}

const variantStyles: Record<string, string> = {
  default: 'bg-[var(--color-surface-2)] text-[var(--color-text-muted)]',
  success: 'bg-[var(--color-accent-light)] text-[var(--color-accent)]',
  danger: 'bg-[var(--color-danger-light)] text-[var(--color-danger)]',
  warning: 'bg-[var(--color-warning-light)] text-[var(--color-warning)]',
  category: 'bg-[var(--color-surface-2)] text-[var(--color-text)]',
};

export function Badge({
  children,
  variant = 'default',
  className = '',
  bgColor,
  textColor,
}: BadgeProps) {
  const style = bgColor && textColor ? { backgroundColor: bgColor, color: textColor } : undefined;
  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium
        ${!style ? variantStyles[variant] : ''}
        ${className}
      `}
      style={style}
    >
      {children}
    </span>
  );
}
