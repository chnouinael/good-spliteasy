import { useState } from 'react';
import { X } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAppStore, type CreateGroupInput } from '@/store/appStore';
import type { Group } from '@/types';

const EMOJIS = ['🏖️', '🏔️', '🍕', '🎉', '🏠', '🚗', '✈️', '🎵', '⚽', '🎮', '🍻', '🎂', '📦', '🛒', '🌍'];
const CURRENCIES: { value: Group['currency']; label: string }[] = [
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'USD', label: 'USD ($)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'CHF', label: 'CHF' },
];

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: (groupId: string) => void;
}

export function CreateGroupModal({ isOpen, onClose, onCreated }: CreateGroupModalProps) {
  const addGroup = useAppStore((s) => s.addGroup);
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🎉');
  const [currency, setCurrency] = useState<Group['currency']>('EUR');
  const [memberNames, setMemberNames] = useState<string[]>([]);
  const [newMemberName, setNewMemberName] = useState('');
  const [error, setError] = useState('');

  const handleAddMember = () => {
    const trimmed = newMemberName.trim();
    if (!trimmed) return;
    if (memberNames.includes(trimmed)) {
      setNewMemberName('');
      return;
    }
    setMemberNames([...memberNames, trimmed]);
    setNewMemberName('');
  };

  const handleRemoveMember = (index: number) => {
    setMemberNames(memberNames.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Donnez un nom au groupe.');
      return;
    }
    if (memberNames.length < 2) {
      setError('Ajoutez au moins 2 membres.');
      return;
    }
    const input: CreateGroupInput = {
      name: name.trim(),
      emoji,
      currency,
      members: memberNames.map((n) => ({ name: n })),
    };
    const id = addGroup(input);
    setName('');
    setEmoji('🎉');
    setCurrency('EUR');
    setMemberNames([]);
    onClose();
    onCreated?.(id);
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Nouveau groupe">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Nom du groupe"
          placeholder="Ex: Week-end Lyon"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Emoji
          </label>
          <div className="flex flex-wrap gap-2">
            {EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`
                  rounded-lg p-2 text-2xl transition
                  ${emoji === e ? 'bg-[var(--color-accent-light)] ring-2 ring-[var(--color-accent)]' : 'hover:bg-[var(--color-surface-2)]'}
                `}
              >
                {e}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Devise
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Group['currency'])}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(45,106,79,0.12)]"
          >
            {CURRENCIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]">
            Membres (min. 2)
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="Nom du membre"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMember())}
            />
            <Button type="button" variant="secondary" onClick={handleAddMember}>
              Ajouter
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {memberNames.map((n, i) => (
              <span
                key={`${n}-${i}`}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-2)] px-3 py-1 text-sm"
              >
                {n}
                <button
                  type="button"
                  onClick={() => handleRemoveMember(i)}
                  className="rounded p-0.5 hover:bg-[var(--color-border)]"
                  aria-label={`Retirer ${n}`}
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>
        {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Annuler
          </Button>
          <Button type="submit">Créer le groupe</Button>
        </div>
      </form>
    </Modal>
  );
}
