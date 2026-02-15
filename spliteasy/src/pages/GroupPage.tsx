import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Receipt, Wallet, FileText } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GroupAvatar } from '@/components/groups/GroupAvatar';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { ExpenseList } from '@/components/expenses/ExpenseList';
import { AddExpenseModal } from '@/components/expenses/AddExpenseModal';
import { BalanceList } from '@/components/balances/BalanceList';
import { SummaryView } from '@/components/summary/SummaryView';
import { useGroup } from '@/hooks/useGroups';
import { useAppStore } from '@/store/appStore';

type TabId = 'expenses' | 'balances' | 'summary';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'expenses', label: 'Dépenses', icon: <Receipt size={18} /> },
  { id: 'balances', label: 'Soldes', icon: <Wallet size={18} /> },
  { id: 'summary', label: 'Résumé', icon: <FileText size={18} /> },
];

export function GroupPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const group = useGroup(id);
  const [tab, setTab] = useState<TabId>('expenses');
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);
  const deleteExpense = useAppStore((s) => s.deleteExpense);
  const archiveGroup = useAppStore((s) => s.archiveGroup);

  if (!group) {
    return (
      <Layout onCreateGroup={() => {}}>
        <div className="py-20 text-center text-[var(--color-text-muted)]">
          <p>Groupe introuvable.</p>
          <Button variant="secondary" className="mt-4" onClick={() => navigate('/')}>
            Retour à l’accueil
          </Button>
        </div>
      </Layout>
    );
  }

  const handleCloseGroup = () => {
    archiveGroup(group.id);
    navigate('/');
  };

  return (
    <Layout onCreateGroup={() => {}}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-4xl"
      >
        <header className="mb-8">
          <div className="flex flex-wrap items-start gap-4">
            <GroupAvatar group={group} size="lg" />
            <div className="min-w-0 flex-1">
              <h1 className="font-instrument text-2xl italic text-[var(--color-text)] md:text-3xl">
                {group.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <div className="flex -space-x-2">
                  {group.members.map((m) => (
                    <div key={m.id} className="ring-2 ring-[var(--color-surface)]">
                      <Avatar member={m} size="sm" />
                    </div>
                  ))}
                </div>
                <Button
                  variant="primary"
                  className="gap-1"
                  icon={<Plus size={18} />}
                  onClick={() => setAddExpenseOpen(true)}
                >
                  Ajouter une dépense
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="mb-6 flex gap-1 rounded-xl bg-[var(--color-surface-2)] p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`
                flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition
                ${tab === t.id ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'}
              `}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === 'expenses' && (
            <motion.div
              key="expenses"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <ExpenseList
                groupId={group.id}
                onDeleteExpense={(expenseId) => deleteExpense(expenseId)}
              />
            </motion.div>
          )}
          {tab === 'balances' && (
            <motion.div
              key="balances"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <BalanceList groupId={group.id} />
            </motion.div>
          )}
          {tab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <SummaryView
                groupId={group.id}
                group={group}
                onCloseGroup={handleCloseGroup}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AddExpenseModal
        isOpen={addExpenseOpen}
        onClose={() => setAddExpenseOpen(false)}
        group={group}
      />
    </Layout>
  );
}
