import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { EXPENSE_CATEGORIES, CATEGORY_EMOJIS } from '@/lib/expenseCategories';
import { useAppStore } from '@/store/appStore';
import type { Group } from '@/types';
import type { ExpenseCategory } from '@/types';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: Group;
}

export function AddExpenseModal({ isOpen, onClose, group }: AddExpenseModalProps) {
  const addExpense = useAppStore((s) => s.addExpense);
  const [title, setTitle] = useState('');
  const [amountStr, setAmountStr] = useState('');
  const [paidById, setPaidById] = useState(group.members[0]?.id ?? '');
  const [splitBetween, setSplitBetween] = useState<string[]>(
    group.members.map((m) => m.id)
  );
  const [category, setCategory] = useState<ExpenseCategory>('autre');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');

  const amount = Math.round(parseFloat(amountStr.replace(',', '.')) * 100) || 0;

  const toggleMember = (id: string) => {
    setSplitBetween((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Titre requis.');
      return;
    }
    if (amount <= 0) {
      setError('Montant invalide.');
      return;
    }
    if (splitBetween.length === 0) {
      setError('Sélectionnez au moins un membre.');
      return;
    }
    addExpense({
      groupId: group.id,
      title: title.trim(),
      amount,
      paidById,
      splitBetween,
      category,
      date: new Date(date).toISOString(),
    });
    setTitle('');
    setAmountStr('');
    setPaidById(group.members[0]?.id ?? '');
    setSplitBetween(group.members.map((m) => m.id));
    setCategory('autre');
    setDate(new Date().toISOString().slice(0, 10));
    onClose();
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Ajouter une dépense">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Titre"
          placeholder="Ex: Dîner au resto"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Montant ({group.currency})
          </label>
          <div className="flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] focus-within:border-[var(--color-accent)] focus-within:ring-[3px] focus-within:ring-[rgba(45,106,79,0.12)]">
            <input
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className="w-full bg-transparent px-3 py-2.5 font-instrument text-lg text-[var(--color-text)] placeholder-[var(--color-text-subtle)] focus:outline-none"
            />
            <span className="pr-3 text-[var(--color-text-muted)]">
              {group.currency === 'EUR' ? '€' : group.currency === 'USD' ? '$' : group.currency === 'GBP' ? '£' : 'CHF'}
            </span>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Payé par
          </label>
          <select
            value={paidById}
            onChange={(e) => setPaidById(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(45,106,79,0.12)]"
          >
            {group.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--color-text-muted)]">
            Partagé entre
          </label>
          <div className="flex flex-wrap gap-2">
            {group.members.map((m) => (
              <label
                key={m.id}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-2 has-[:checked]:border-[var(--color-accent)] has-[:checked]:bg-[var(--color-accent-light)]"
              >
                <input
                  type="checkbox"
                  checked={splitBetween.includes(m.id)}
                  onChange={() => toggleMember(m.id)}
                  className="rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                />
                <Avatar member={m} size="sm" showName maxNameLength={15} />
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Catégorie
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(45,106,79,0.12)]"
          >
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_EMOJIS[c]} {c}
              </option>
            ))}
          </select>
        </div>
        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Annuler
          </Button>
          <Button type="submit">Ajouter</Button>
        </div>
      </form>
    </Modal>
  );
}
