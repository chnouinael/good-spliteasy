import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}

export function ProgressBar({
  value,
  max,
  className = '',
  barClassName = '',
  showLabel = false,
}: ProgressBarProps) {
  const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <div className={`w-full ${className}`}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-2)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full rounded-full bg-[var(--color-accent)] ${barClassName}`}
        />
      </div>
      {showLabel && (
        <span className="mt-1 block text-xs text-[var(--color-text-muted)]">
          {percentage.toFixed(0)}%
        </span>
      )}
    </div>
  );
}
