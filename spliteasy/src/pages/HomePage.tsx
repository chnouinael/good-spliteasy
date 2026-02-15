import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { GroupList } from '@/components/groups/GroupList';
import { CreateGroupModal } from '@/components/groups/CreateGroupModal';
import { useActiveGroups } from '@/hooks/useGroups';

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <svg
        className="mb-6 h-24 w-24 text-[var(--color-text-subtle)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <p className="text-lg font-medium text-[var(--color-text)]">
        Créez votre premier groupe
      </p>
      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
        Voyages, colocations, soirées… partagez les dépenses en un clin d’œil.
      </p>
    </motion.div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const groups = useActiveGroups();
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <Layout onCreateGroup={() => setCreateModalOpen(true)}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-4xl"
      >
        <header className="mb-10">
          <h1 className="font-instrument text-3xl italic text-[var(--color-text)] md:text-4xl">
            Vos dépenses, <em>sans prise de tête.</em>
          </h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Créez un groupe, ajoutez des dépenses, réglez en un rien de temps.
          </p>
        </header>

        <GroupList
          groups={groups}
          emptyMessage={<EmptyState />}
        />

        <motion.button
          type="button"
          whileHover={{ rotate: 45 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCreateModalOpen(true)}
          className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-[0_4px_20px_rgba(45,106,79,0.35)] hover:bg-[var(--color-accent-hover)] md:bottom-8 md:right-8"
          aria-label="Créer un groupe"
        >
          <Plus size={24} />
        </motion.button>
      </motion.div>

      <CreateGroupModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={(groupId) => navigate(`/group/${groupId}`)}
      />
    </Layout>
  );
}
