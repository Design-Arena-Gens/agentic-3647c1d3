"use client";
import useSWR from 'swr';
import { apiFetch } from '@/lib/api';

const fetcher = (url: string) => apiFetch(url).then(r => r.json());

export default function MetricsCards() {
  const { data, mutate } = useSWR('/metrics/today', fetcher, { refreshInterval: 30_000 });

  return (
    <div className="grid md:grid-cols-4 gap-4">
      <div className="card p-4">
        <div className="text-xs text-neutral-400">Active Dialogs</div>
        <div className="mt-2 text-2xl font-semibold">{data?.dialogs_active ?? '?'}</div>
      </div>
      <div className="card p-4">
        <div className="text-xs text-neutral-400">Conversion</div>
        <div className="mt-2 text-2xl font-semibold">{data ? Math.round(data.conversion * 100) + '%' : '?'}</div>
      </div>
      <div className="card p-4">
        <div className="text-xs text-neutral-400">Bookings</div>
        <div className="mt-2 text-2xl font-semibold">{data?.bookings ?? '?'}</div>
      </div>
      <div className="card p-4">
        <div className="text-xs text-neutral-400">Avg Response</div>
        <div className="mt-2 text-2xl font-semibold">{data ? Math.round(data.avg_response_ms / 1000) + 's' : '?'}</div>
      </div>
    </div>
  );
}
