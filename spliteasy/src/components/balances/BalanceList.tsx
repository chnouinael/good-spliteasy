import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BalanceCard } from './BalanceCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useGroup } from '@/hooks/useGroups';
import { useBalances } from '@/hooks/useBalances';

interface BalanceListProps {
  groupId: string;
}

export function BalanceList({ groupId }: BalanceListProps) {
  const group = useGroup(groupId);
  const balances = useBalances(groupId);

  const { list, maxAbs } = useMemo(() => {
    const withMember = balances
      .map((b) => ({ balance: b, member: group?.members.find((m) => m.id === b.memberId) }))
      .filter((x): x is { balance: { memberId: string; amount: number }; member: NonNullable<typeof group.members[0]> } => !!x.member);
    const max = Math.max(...withMember.map((x) => Math.abs(x.balance.amount)), 1);
    return { list: withMember, maxAbs: max };
  }, [balances, group?.members]);

  if (!group) return null;

  if (list.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-2)] py-16 text-center text-[var(--color-text-muted)]">
        <p>Aucun membre dans ce groupe.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {list.map(({ balance, member }, i) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <BalanceCard
            balance={balance}
            member={member}
            currency={group.currency}
          />
          <div className="mt-2 px-1">
            <ProgressBar
              value={Math.abs(balance.amount)}
              max={maxAbs}
              barClassName={balance.amount >= 0 ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-danger)]'}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
