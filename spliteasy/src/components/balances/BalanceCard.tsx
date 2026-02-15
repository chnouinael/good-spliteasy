import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/formatters';
import type { Balance } from '@/types';
import type { Member } from '@/types';
import type { Group } from '@/types';

interface BalanceCardProps {
  balance: Balance;
  member: Member;
  currency: Group['currency'];
}

export function BalanceCard({ balance, member, currency }: BalanceCardProps) {
  const isPositive = balance.amount > 0;

  return (
    <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <Avatar member={member} size="lg" showName />
      <div className="text-right">
        <span className="font-instrument text-lg text-[var(--color-text)]">
          {formatCurrency(balance.amount, currency)}
        </span>
        <div className="mt-1">
          {isPositive ? (
            <Badge variant="success">On lui doit {formatCurrency(balance.amount, currency)}</Badge>
          ) : (
            <Badge variant="danger">Il doit {formatCurrency(Math.abs(balance.amount), currency)}</Badge>
          )}
        </div>
      </div>
    </div>
  );
}
