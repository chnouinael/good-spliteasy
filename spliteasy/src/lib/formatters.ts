import type { Group } from '@/types';

const CURRENCY_SYMBOLS: Record<Group['currency'], string> = {
  EUR: '€',
  USD: '$',
  GBP: '£',
  CHF: 'CHF',
};

/**
 * Montant en centimes → string avec 2 décimales et symbole devise
 */
export function formatCurrency(amountInCents: number, currency: Group['currency'] = 'EUR'): string {
  const value = amountInCents / 100;
  const symbol = CURRENCY_SYMBOLS[currency];
  return `${value.toFixed(2).replace('.', ',')} ${symbol}`;
}

/**
 * Pour affichage "12,50 €" (montant déjà en unités)
 */
export function formatAmount(amount: number, currency: Group['currency'] = 'EUR'): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  return `${amount.toFixed(2).replace('.', ',')} ${symbol}`;
}

/**
 * Date ISO → format court (ex: 14 févr. 2025)
 */
export function formatDate(isoDate: string): string {
  const d = new Date(isoDate);
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Date ISO → format relatif (ex: Il y a 2 jours)
 */
export function formatRelativeDate(isoDate: string): string {
  const d = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Hier';
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  return formatDate(isoDate);
}

/**
 * Tronque un nom avec ellipsis
 */
export function truncateName(name: string, maxLength: number): string {
  if (name.length <= maxLength) return name;
  return name.slice(0, maxLength - 3) + '...';
}
