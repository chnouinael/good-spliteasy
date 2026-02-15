import { EXPENSE_CATEGORIES, CATEGORY_EMOJIS, CATEGORY_COLORS } from '@/lib/expenseCategories';
import type { ExpenseCategory } from '@/types';

interface ExpenseFiltersProps {
  selected: ExpenseCategory | 'all';
  onSelect: (category: ExpenseCategory | 'all') => void;
}

export function ExpenseFilters({ selected, onSelect }: ExpenseFiltersProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`
          shrink-0 rounded-full px-4 py-2 text-sm font-medium transition
          ${selected === 'all' ? 'bg-[var(--color-accent)] text-white' : 'bg-[var(--color-surface-2)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)]'}
        `}
      >
        Toutes
      </button>
      {EXPENSE_CATEGORIES.map((cat) => {
        const colors = CATEGORY_COLORS[cat];
        const isSelected = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`
              shrink-0 rounded-full px-4 py-2 text-sm font-medium transition
              ${isSelected ? 'ring-2 ring-[var(--color-accent)]' : 'opacity-80 hover:opacity-100'}
            `}
            style={{ backgroundColor: colors.bg, color: colors.text }}
          >
            {CATEGORY_EMOJIS[cat]} {cat}
          </button>
        );
      })}
    </div>
  );
}
