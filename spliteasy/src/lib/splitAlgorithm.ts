import type { Expense, Member, Balance, Settlement } from '@/types';

/**
 * Calcule le solde net de chaque membre.
 * Positif = on lui doit de l'argent, Négatif = il doit de l'argent.
 */
export function calculateBalances(expenses: Expense[], members: Member[]): Balance[] {
  const balances = new Map<string, number>();

  for (const member of members) {
    balances.set(member.id, 0);
  }

  for (const expense of expenses) {
    const paidById = expense.paidById;
    const splitBetween = expense.splitBetween;
    const amount = expense.amount;
    const sharePerPerson = splitBetween.length > 0 ? amount / splitBetween.length : 0;

    const paidAmount = balances.get(paidById) ?? 0;
    balances.set(paidById, paidAmount + amount);

    for (const memberId of splitBetween) {
      const current = balances.get(memberId) ?? 0;
      balances.set(memberId, current - sharePerPerson);
    }
  }

  return members.map((m) => ({
    memberId: m.id,
    amount: Math.round((balances.get(m.id) ?? 0)),
  }));
}

/**
 * Minimise le nombre de transactions pour solder tous les comptes.
 * Algorithme greedy : plus grand débiteur rembourse le plus grand créditeur.
 */
export function calculateSettlements(balances: Balance[]): Settlement[] {
  const creditors: { id: string; amount: number }[] = [];
  const debtors: { id: string; amount: number }[] = [];

  for (const b of balances) {
    if (b.amount > 0) {
      creditors.push({ id: b.memberId, amount: b.amount });
    } else if (b.amount < 0) {
      debtors.push({ id: b.memberId, amount: -b.amount });
    }
  }

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  let i = 0;
  let j = 0;

  while (i < creditors.length && j < debtors.length) {
    const creditor = creditors[i];
    const debtor = debtors[j];
    const amount = Math.min(creditor.amount, debtor.amount);

    if (amount <= 0) break;

    settlements.push({
      fromId: debtor.id,
      toId: creditor.id,
      amount,
    });

    creditor.amount -= amount;
    debtor.amount -= amount;

    if (creditor.amount <= 0) i++;
    if (debtor.amount <= 0) j++;
  }

  return settlements;
}
