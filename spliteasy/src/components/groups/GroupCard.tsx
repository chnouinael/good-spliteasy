import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GroupAvatar } from './GroupAvatar';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { formatCurrency, formatRelativeDate } from '@/lib/formatters';
import type { Group } from '@/types';
import { useExpensesByGroup } from '@/hooks/useExpenses';

interface GroupCardProps {
  group: Group;
  index?: number;
}

export function GroupCard({ group, index = 0 }: GroupCardProps) {
  const expenses = useExpensesByGroup(group.id);
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const lastActivity =
    expenses.length > 0
      ? expenses.reduce((latest, e) =>
          new Date(e.date) > new Date(latest) ? e : latest
        ).date
      : group.createdAt;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/group/${group.id}`}>
        <Card className="p-5">
          <div className="flex gap-4">
            <GroupAvatar group={group} size="md" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-instrument text-lg italic text-[var(--color-text)]">
                {group.name}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <span>{group.members.length} membre{group.members.length > 1 ? 's' : ''}</span>
                <span>·</span>
                <span>{expenses.length} dépense{expenses.length > 1 ? 's' : ''}</span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex -space-x-2">
                  {group.members.slice(0, 4).map((m) => (
                    <div key={m.id} className="ring-2 ring-[var(--color-surface)]">
                      <Avatar member={m} size="sm" />
                    </div>
                  ))}
                </div>
                <div className="text-right">
                  <div className="font-instrument text-base text-[var(--color-text)]">
                    {formatCurrency(totalSpent, group.currency)}
                  </div>
                  <div className="text-xs text-[var(--color-text-subtle)]">
                    {formatRelativeDate(lastActivity)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
