import { type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Plus } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  onCreateGroup: () => void;
}

export function Layout({ children, onCreateGroup }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 md:pb-0">
      <Sidebar onCreateGroup={onCreateGroup} />
      <Header />
      <main className="md:ml-[240px] min-h-screen pt-14 md:pt-0 md:min-h-0">
        <div className="p-6 md:p-8">{children}</div>
      </main>
      {/* Bottom nav mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[var(--color-border)] bg-[var(--color-surface)] py-2 md:hidden">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 rounded-lg px-6 py-2 text-sm ${
            location.pathname === '/' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
          }`}
        >
          <Home size={24} />
          Groupes
        </Link>
        <button
          type="button"
          onClick={onCreateGroup}
          className="flex flex-col items-center gap-1 rounded-lg px-6 py-2 text-sm text-[var(--color-accent)]"
        >
          <Plus size={24} />
          Nouveau
        </button>
      </nav>
    </div>
  );
}
