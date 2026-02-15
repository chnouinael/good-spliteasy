import { useMemo } from 'react';
import { useAppStore } from '@/store/appStore';
import type { Expense } from '@/types';

export function useExpenses(): Expense[] {
  return useAppStore((state) => state.expenses);
}

export function useExpensesByGroup(groupId: string | undefined): Expense[] {
  const expenses = useAppStore((state) => state.expenses);
  return useMemo(
    () => (groupId ? expenses.filter((e) => e.groupId === groupId) : []),
    [expenses, groupId]
  );
}

export function useExpensesByGroupSorted(groupId: string | undefined): Expense[] {
  const list = useExpensesByGroup(groupId);
  return useMemo(
    () => [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [list]
  );
}
