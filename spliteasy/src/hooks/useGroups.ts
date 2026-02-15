import { useMemo } from 'react';
import { useAppStore } from '@/store/appStore';
import type { Group } from '@/types';

export function useGroups(): Group[] {
  return useAppStore((state) => state.groups);
}

export function useGroup(id: string | undefined): Group | undefined {
  const groups = useAppStore((state) => state.groups);
  return useMemo(() => groups.find((g) => g.id === id), [groups, id]);
}

export function useActiveGroups(): Group[] {
  const groups = useGroups();
  return useMemo(() => groups.filter((g) => !g.archived), [groups]);
}
