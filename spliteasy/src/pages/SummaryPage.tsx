import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SummaryView } from '@/components/summary/SummaryView';
import { useGroup } from '@/hooks/useGroups';
import { useAppStore } from '@/store/appStore';

export function SummaryPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const group = useGroup(id);
  const archiveGroup = useAppStore((s) => s.archiveGroup);

  if (!group) {
    return (
      <Layout onCreateGroup={() => {}}>
        <div className="py-20 text-center text-[var(--color-text-muted)]">
          <p>Groupe introuvable.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout onCreateGroup={() => {}}>
      <div className="mx-auto max-w-2xl">
        <SummaryView
          groupId={group.id}
          group={group}
          onCloseGroup={() => {
            archiveGroup(group.id);
            navigate('/');
          }}
        />
      </div>
    </Layout>
  );
}
