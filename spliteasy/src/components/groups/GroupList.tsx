import { motion } from 'framer-motion';
import { GroupCard } from './GroupCard';
import type { Group } from '@/types';

interface GroupListProps {
  groups: Group[];
  emptyMessage?: React.ReactNode;
}

export function GroupList({ groups, emptyMessage }: GroupListProps) {
  if (groups.length === 0) {
    return <div className="py-12">{emptyMessage}</div>;
  }

  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: { staggerChildren: 0.05 },
        },
        hidden: {},
      }}
    >
      {groups.map((group, i) => (
        <GroupCard key={group.id} group={group} index={i} />
      ))}
    </motion.div>
  );
}
