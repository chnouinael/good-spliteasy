import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] shadow-[0_2px_8px_rgba(45,106,79,0.25)]',
  secondary:
    'bg-transparent border border-[var(--color-border-strong)] text-[var(--color-text)] hover:bg-[var(--color-surface-2)]',
  ghost:
    'bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface-2)]',
  danger:
    'bg-[var(--color-danger)] text-white hover:opacity-90',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', children, className = '', icon, disabled, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type="button"
        whileHover={disabled ? undefined : { scale: 1.01 }}
        whileTap={disabled ? undefined : { scale: 0.99 }}
        className={`
          inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-2.5
          text-sm font-medium transition-all duration-150 ease-out
          disabled:opacity-50 disabled:cursor-not-allowed
          ${variantClasses[variant]}
          ${className}
        `}
        disabled={disabled}
        {...props}
      >
        {icon}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
