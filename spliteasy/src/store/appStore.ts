import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState as AppStateType, Group, Expense, Member } from '@/types';
import { getColorForName } from '@/lib/colorGenerator';

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export type CreateGroupInput = {
  name: string;
  emoji: string;
  currency: Group['currency'];
  members: { name: string }[];
};

interface AppState extends AppStateType {
  addGroup: (group: CreateGroupInput) => string;
  updateGroup: (id: string, updates: Partial<Group>) => void;
  deleteGroup: (id: string) => void;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => string;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  addMemberToGroup: (groupId: string, name: string) => string;
  removeMemberFromGroup: (groupId: string, memberId: string) => void;
  archiveGroup: (groupId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      groups: [],
      expenses: [],

      addGroup: (groupData) => {
        const id = generateId();
        const createdAt = new Date().toISOString();
        const members: Member[] = groupData.members.map((m) =>
          ensureMemberColor({
            id: generateId(),
            name: m.name,
            color: getColorForName(m.name),
          })
        );
        const group: Group = {
          id,
          name: groupData.name,
          emoji: groupData.emoji,
          currency: groupData.currency,
          members,
          createdAt,
        };
        set((state) => ({ groups: [...state.groups, group] }));
        return id;
      },

      updateGroup: (id, updates) => {
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === id ? { ...g, ...updates } : g
          ),
        }));
      },

      deleteGroup: (id) => {
        set((state) => ({
          groups: state.groups.filter((g) => g.id !== id),
          expenses: state.expenses.filter((e) => e.groupId !== id),
        }));
      },

      addExpense: (expenseData) => {
        const id = generateId();
        const createdAt = new Date().toISOString();
        const expense: Expense = { ...expenseData, id, createdAt };
        set((state) => ({ expenses: [...state.expenses, expense] }));
        return id;
      },

      updateExpense: (id, updates) => {
        set((state) => ({
          expenses: state.expenses.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        }));
      },

      deleteExpense: (id) => {
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        }));
      },

      addMemberToGroup: (groupId, name) => {
        const memberId = generateId();
        const member: Member = {
          id: memberId,
          name,
          color: getColorForName(name),
        };
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: [...g.members, member] }
              : g
          ),
        }));
        return memberId;
      },

      removeMemberFromGroup: (groupId, memberId) => {
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: g.members.filter((m) => m.id !== memberId) }
              : g
          ),
          expenses: state.expenses
            .filter((e) => e.groupId !== groupId || !e.paidById || !e.splitBetween?.includes(memberId))
            .map((e) => {
              if (e.groupId !== groupId) return e;
              return {
                ...e,
                paidById: e.paidById === memberId ? (e.splitBetween.find((id) => id !== memberId) ?? e.paidById) : e.paidById,
                splitBetween: e.splitBetween.filter((id) => id !== memberId),
              };
            }),
        }));
      },

      archiveGroup: (groupId) => {
        get().updateGroup(groupId, { archived: true });
      },
    }),
    {
      name: 'spliteasy-storage',
      partialize: (state) => ({ groups: state.groups, expenses: state.expenses }),
    }
  )
);
