import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 md:hidden">
      <Link to="/" className="font-instrument text-xl italic text-[var(--color-text)]">
        SplitEasy
      </Link>
      <button
        type="button"
        className="rounded-lg p-2 text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)]"
        aria-label="Menu"
      >
        <Menu size={24} />
      </button>
    </header>
  );
}
