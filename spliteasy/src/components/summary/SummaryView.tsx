import { SettlementList } from '@/components/balances/SettlementList';
import { useSettlements } from '@/hooks/useBalances';

interface SummaryViewProps {
  groupId: string;
  group: { id: string; members: { id: string; name: string; color: string }[]; currency: 'EUR' | 'USD' | 'GBP' | 'CHF' };
  onMarkSettled?: (fromId: string, toId: string, amount: number) => void;
  onCloseGroup?: () => void;
}

export function SummaryView({ groupId, group, onMarkSettled, onCloseGroup }: SummaryViewProps) {
  const settlements = useSettlements(groupId);

  return (
    <SettlementList
      settlements={settlements}
      group={group}
      onMarkSettled={onMarkSettled}
      onCloseGroup={onCloseGroup}
    />
  );
}
