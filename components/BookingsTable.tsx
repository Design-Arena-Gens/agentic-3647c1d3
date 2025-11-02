"use client";
import useSWR from 'swr';
import { apiFetch } from '@/lib/api';

const fetcher = (u: string) => apiFetch(u).then(r => r.json());

export default function BookingsTable() {
  const { data } = useSWR('/bookings', fetcher);
  return (
    <div className="card p-4 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-neutral-400">
          <tr>
            <th className="py-2">External ID</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((b: any) => (
            <tr key={b.external_id} className="border-t border-neutral-800">
              <td className="py-2">{b.external_id}</td>
              <td>{b.customerName}</td>
              <td>{b.service}</td>
              <td>{new Date(b.time).toLocaleString()}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
