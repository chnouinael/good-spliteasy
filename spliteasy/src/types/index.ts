export interface Member {
  id: string;
  name: string;
  color: string;
}

export interface Expense {
  id: string;
  groupId: string;
  title: string;
  amount: number;
  paidById: string;
  splitBetween: string[];
  category: ExpenseCategory;
  date: string;
  createdAt: string;
}

export type ExpenseCategory =
  | 'restaurant'
  | 'transport'
  | 'hébergement'
  | 'courses'
  | 'loisirs'
  | 'autre';

export interface Group {
  id: string;
  name: string;
  emoji: string;
  members: Member[];
  createdAt: string;
  currency: 'EUR' | 'USD' | 'GBP' | 'CHF';
  archived?: boolean;
}

export interface Balance {
  memberId: string;
  amount: number;
}

export interface Settlement {
  fromId: string;
  toId: string;
  amount: number;
}

export interface AppState {
  groups: Group[];
  expenses: Expense[];
}
