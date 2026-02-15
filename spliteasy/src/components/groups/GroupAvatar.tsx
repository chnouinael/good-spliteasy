import type { Group } from '@/types';

interface GroupAvatarProps {
  group: Group;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-5xl',
};

export function GroupAvatar({ group, size = 'md', className = '' }: GroupAvatarProps) {
  return (
    <div
      className={`
        flex shrink-0 items-center justify-center rounded-2xl bg-[var(--color-surface-2)]
        ${sizeClasses[size]}
        ${className}
      `}
      title={group.name}
    >
      {group.emoji}
    </div>
  );
}
