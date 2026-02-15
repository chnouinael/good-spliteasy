import { forwardRef, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]
            px-3 py-2.5 text-[var(--color-text)] placeholder-[var(--color-text-subtle)]
            focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(45,106,79,0.12)]
            disabled:bg-[var(--color-surface-2)] disabled:cursor-not-allowed
            ${error ? 'border-[var(--color-danger)]' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-[var(--color-danger)]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
