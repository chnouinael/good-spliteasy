import { useMemo } from 'react';
import { useGroup } from '@/hooks/useGroups';
import { useExpensesByGroup } from '@/hooks/useExpenses';
import { calculateBalances, calculateSettlements } from '@/lib/splitAlgorithm';
import type { Balance, Settlement } from '@/types';

export function useBalances(groupId: string | undefined): Balance[] {
  const group = useGroup(groupId);
  const expenses = useExpensesByGroup(groupId);
  return useMemo(() => {
    if (!group) return [];
    return calculateBalances(expenses, group.members);
  }, [group, expenses]);
}

export function useSettlements(groupId: string | undefined): Settlement[] {
  const balances = useBalances(groupId);
  return useMemo(() => calculateSettlements(balances), [balances]);
}
