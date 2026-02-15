import type { ExpenseCategory } from '@/types';

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  restaurant: 'Restaurant',
  transport: 'Transport',
  hébergement: 'Hébergement',
  courses: 'Courses',
  loisirs: 'Loisirs',
  autre: 'Autre',
};

export const CATEGORY_EMOJIS: Record<ExpenseCategory, string> = {
  restaurant: '🍽️',
  transport: '🚗',
  hébergement: '🏠',
  courses: '🛒',
  loisirs: '🎉',
  autre: '📌',
};

export const CATEGORY_COLORS: Record<ExpenseCategory, { bg: string; text: string }> = {
  restaurant: { bg: '#FFF3E8', text: '#C2410C' },
  transport: { bg: '#E0F2FE', text: '#0369A1' },
  hébergement: { bg: '#F3E8FF', text: '#7C3AED' },
  courses: { bg: '#DCFCE7', text: '#15803D' },
  loisirs: { bg: '#FEF3C7', text: '#B45309' },
  autre: { bg: '#F4F3F0', text: '#8A8780' },
};

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'restaurant',
  'transport',
  'hébergement',
  'courses',
  'loisirs',
  'autre',
];
