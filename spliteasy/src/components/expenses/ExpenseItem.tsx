import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/formatters';
import { CATEGORY_EMOJIS, CATEGORY_COLORS } from '@/lib/expenseCategories';
import type { Expense } from '@/types';
import type { Member } from '@/types';
import type { Group } from '@/types';

interface ExpenseItemProps {
  expense: Expense;
  payer: Member | undefined;
  currency: Group['currency'];
  onDelete: () => void;
}

export function ExpenseItem({ expense, payer, currency, onDelete }: ExpenseItemProps) {
  const cat = expense.category;
  const colors = CATEGORY_COLORS[cat];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-[var(--color-text)]">{expense.title}</span>
          <Badge bgColor={colors.bg} textColor={colors.text}>
            {CATEGORY_EMOJIS[cat]} {cat}
          </Badge>
        </div>
        <div className="mt-1 flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
          <span>{formatDate(expense.date)}</span>
          {payer && (
            <>
              <span>·</span>
              <span>Payé par {payer.name}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="font-instrument text-lg text-[var(--color-text)]">
          {formatCurrency(expense.amount, currency)}
        </span>
        <Button
          variant="ghost"
          className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-danger)]"
          onClick={onDelete}
          aria-label="Supprimer la dépense"
        >
          <Trash2 size={18} />
        </Button>
      </div>
    </motion.div>
  );
}
