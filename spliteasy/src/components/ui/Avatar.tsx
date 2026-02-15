import type { Member } from '@/types';
import { truncateName } from '@/lib/formatters';

type Size = 'sm' | 'md' | 'lg';

const sizeClasses: Record<Size, string> = {
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-sm',
  lg: 'h-10 w-10 text-base',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase().slice(0, 2);
  }
  return name.slice(0, 2).toUpperCase();
}

interface AvatarProps {
  member: Member;
  size?: Size;
  className?: string;
  showName?: boolean;
  maxNameLength?: number;
}

export function Avatar({
  member,
  size = 'md',
  className = '',
  showName = false,
  maxNameLength = 20,
}: AvatarProps) {
  const initials = getInitials(member.name);
  const displayName = showName ? truncateName(member.name, maxNameLength) : null;

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div
        className={`
          flex shrink-0 items-center justify-center rounded-full font-medium text-white
          ${sizeClasses[size]}
        `}
        style={{ backgroundColor: member.color }}
        title={member.name}
      >
        {initials}
      </div>
      {showName && displayName && (
        <span className="text-sm text-[var(--color-text)]">{displayName}</span>
      )}
    </div>
  );
}
