import ConversationsTable from '@/components/ConversationsTable';
import RealtimeBadge from '@/components/RealtimeBadge';

export default function Page() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Conversations</h1>
        <RealtimeBadge />
      </div>
      <ConversationsTable />
    </div>
  );
}
