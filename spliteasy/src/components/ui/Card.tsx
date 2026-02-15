import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: 'div' | 'article' | 'section';
}

export function Card({ children, className = '', onClick, as: As = 'div' }: CardProps) {
  const baseClass = `
    rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)]
    shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.04)]
    ${onClick ? 'cursor-pointer transition-all duration-150 hover:border-[var(--color-border-strong)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]' : ''}
    ${className}
  `;

  if (onClick) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        className={baseClass}
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
      >
        {children}
      </motion.div>
    );
  }

  return <As className={baseClass}>{children}</As>;
}
