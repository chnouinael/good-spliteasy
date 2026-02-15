import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExpenseItem } from './ExpenseItem';
import { ExpenseFilters } from './ExpenseFilters';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useGroup } from '@/hooks/useGroups';
import { useExpensesByGroupSorted } from '@/hooks/useExpenses';
import type { ExpenseCategory } from '@/types';

interface ExpenseListProps {
  groupId: string;
  onDeleteExpense: (id: string) => void;
}

export function ExpenseList({ groupId, onDeleteExpense }: ExpenseListProps) {
  const group = useGroup(groupId);
  const expenses = useExpensesByGroupSorted(groupId);
  const [filter, setFilter] = useState<ExpenseCategory | 'all'>('all');
  const [expenseToDelete, setExpenseToDelete] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return expenses;
    return expenses.filter((e) => e.category === filter);
  }, [expenses, filter]);

  const getMember = (id: string) => group?.members.find((m) => m.id === id);

  const handleConfirmDelete = () => {
    if (expenseToDelete) {
      onDeleteExpense(expenseToDelete);
      setExpenseToDelete(null);
    }
  };

  if (!group) return null;

  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-2)] py-16 text-center text-[var(--color-text-muted)]">
        <p>Aucune dépense pour l’instant.</p>
        <p className="mt-1 text-sm">Ajoutez une dépense pour commencer.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ExpenseFilters selected={filter} onSelect={setFilter} />
      <AnimatePresence mode="popLayout">
        <motion.ul
          className="space-y-3"
          variants={{
            visible: { transition: { staggerChildren: 0.03 } },
            hidden: {},
          }}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              payer={getMember(expense.paidById)}
              currency={group.currency}
              onDelete={() => setExpenseToDelete(expense.id)}
            />
          ))}
        </motion.ul>
      </AnimatePresence>

      <Modal
        isOpen={!!expenseToDelete}
        onClose={() => setExpenseToDelete(null)}
        title="Supprimer cette dépense ?"
      >
        <p className="mb-4 text-[var(--color-text-muted)]">
          Cette action est irréversible. Les soldes seront recalculés.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setExpenseToDelete(null)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete}>
            Supprimer
          </Button>
        </div>
      </Modal>
    </div>
  );
}
