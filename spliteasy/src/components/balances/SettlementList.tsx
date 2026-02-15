import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/formatters';
import type { Settlement } from '@/types';
import type { Member } from '@/types';
import type { Group } from '@/types';

interface SettlementListProps {
  settlements: Settlement[];
  group: Group;
  onMarkSettled?: (fromId: string, toId: string, amount: number) => void;
  onCloseGroup?: () => void;
}

function getMember(members: Member[], id: string): Member | undefined {
  return members.find((m) => m.id === id);
}

export function SettlementList({
  settlements,
  group,
  onMarkSettled,
  onCloseGroup,
}: SettlementListProps) {
  const [settled, setSettled] = useState<Set<string>>(new Set());

  const handleMarkSettled = (s: Settlement) => {
    const key = `${s.fromId}-${s.toId}-${s.amount}`;
    setSettled((prev) => new Set(prev).add(key));
    onMarkSettled?.(s.fromId, s.toId, s.amount);
  };

  const visibleSettlements = settlements.filter((s) => {
    const key = `${s.fromId}-${s.toId}-${s.amount}`;
    return !settled.has(key);
  });

  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-3 font-instrument text-lg italic text-[var(--color-text)]">
          Pour solder les comptes
        </h3>
        {visibleSettlements.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-2)] py-12 text-center text-[var(--color-text-muted)]">
            {settlements.length === 0 ? (
              <>
                <p>Aucun remboursement à prévoir.</p>
                <p className="mt-1 text-sm">Les comptes sont à jour.</p>
              </>
            ) : (
              <p>Tous les remboursements ont été marqués comme effectués.</p>
            )}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <ul className="space-y-3">
              {visibleSettlements.map((s) => {
                const from = getMember(group.members, s.fromId);
                const to = getMember(group.members, s.toId);
                if (!from || !to) return null;
                return (
                  <motion.li
                    key={`${s.fromId}-${s.toId}-${s.amount}`}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <Avatar member={from} size="md" showName />
                      <ArrowRight className="shrink-0 text-[var(--color-text-muted)]" size={20} />
                      <Avatar member={to} size="md" showName />
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-instrument text-lg font-semibold text-[var(--color-text)]">
                        {formatCurrency(s.amount, group.currency)}
                      </span>
                      {onMarkSettled && (
                        <Button
                          variant="secondary"
                          className="gap-1"
                          icon={<Check size={16} />}
                          onClick={() => handleMarkSettled(s)}
                        >
                          Remboursé
                        </Button>
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </AnimatePresence>
        )}
      </section>
      {onCloseGroup && (
        <div className="pt-4">
          <Button variant="secondary" className="w-full" onClick={onCloseGroup}>
            Clôturer le groupe
          </Button>
        </div>
      )}
    </div>
  );
}
