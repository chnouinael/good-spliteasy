import { Link, useLocation } from 'react-router-dom';
import { Home, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SidebarProps {
  onCreateGroup: () => void;
}

export function Sidebar({ onCreateGroup }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[240px] border-r border-[var(--color-border)] bg-[var(--color-surface)] md:block">
      <div className="flex h-full flex-col p-4">
        <Link
          to="/"
          className="mb-6 font-instrument text-2xl italic text-[var(--color-text)]"
        >
          SplitEasy
        </Link>
        <nav className="flex flex-col gap-1">
          <Link
            to="/"
            className={`
              flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
              ${location.pathname === '/' ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]'}
            `}
          >
            <Home size={20} />
            Groupes
          </Link>
        </nav>
        <div className="mt-auto pt-4">
          <Button
            variant="primary"
            className="w-full"
            icon={<Plus size={18} />}
            onClick={onCreateGroup}
          >
            Nouveau groupe
          </Button>
        </div>
      </div>
    </aside>
  );
}
