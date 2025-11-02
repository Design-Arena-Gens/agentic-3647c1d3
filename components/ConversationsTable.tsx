"use client";
import useSWR from 'swr';
import { apiFetch, openSSE } from '@/lib/api';
import { useEffect } from 'react';

const fetcher = (url: string) => apiFetch(url).then(r => r.json());

export default function ConversationsTable() {
  const { data, mutate } = useSWR('/conversations', fetcher);

  useEffect(() => {
    const es = openSSE(() => mutate());
    return () => es.close();
  }, [mutate]);

  async function updateConversation(id: string, patch: any) {
    await apiFetch(`/conversations/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
    mutate();
  }

  return (
    <div className="card p-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-neutral-400">
          <tr>
            <th className="py-2">ID</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Escalated</th>
            <th>Updated</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data?.map((c: any) => (
            <tr key={c.id} className="border-t border-neutral-800">
              <td className="py-2">{c.id}</td>
              <td>{c.customerName}</td>
              <td>{c.status}</td>
              <td>{c.escalated ? 'Yes' : 'No'}</td>
              <td>{new Date(c.updatedAt).toLocaleString()}</td>
              <td className="text-right space-x-2">
                <button className="btn text-xs bg-neutral-800" onClick={() => updateConversation(c.id, { escalated: !c.escalated })}>{c.escalated ? 'De-escalate' : 'Escalate'}</button>
                {c.status !== 'closed' && (
                  <button className="btn text-xs bg-neutral-800" onClick={() => updateConversation(c.id, { status: 'closed' })}>Close</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
