"use client";
import useSWR from 'swr';
import { apiFetch, openSSE } from '@/lib/api';
import { useEffect } from 'react';

const fetcher = (u: string) => apiFetch(u).then(r => r.json());

export default function AlertsList() {
  const { data, mutate } = useSWR('/alerts', fetcher);
  useEffect(() => {
    const es = openSSE(() => mutate());
    return () => es.close();
  }, [mutate]);

  async function ack(id: string) {
    await apiFetch(`/alerts/${id}/ack`, { method: 'POST' });
    mutate();
  }

  return (
    <div className="card p-4 space-y-2">
      {data?.map((a: any) => (
        <div key={a.id} className="flex items-center justify-between border border-neutral-800 rounded p-3 bg-neutral-900/40">
          <div>
            <div className="text-sm font-medium">[{a.type}] {a.message}</div>
            <div className="text-xs text-neutral-400">{new Date(a.created_at).toLocaleString()}</div>
          </div>
          <div>
            {a.acked ? (
              <span className="text-xs text-neutral-400">Acked</span>
            ) : (
              <button className="btn text-xs bg-neutral-800" onClick={() => ack(a.id)}>Acknowledge</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
