"use client";
import { Line } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';
import useSWR from 'swr';
import { apiFetch } from '@/lib/api';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const fetcher = (url: string) => apiFetch(url).then(r => r.json());

export default function MetricsChart() {
  const from = new Date(Date.now() - 13 * 86400_000).toISOString().slice(0,10);
  const to = new Date().toISOString().slice(0,10);
  const { data } = useSWR(`/metrics/daily?from=${from}&to=${to}`, fetcher);

  const labels = data?.map((p: any) => p.date) ?? [];
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Bookings',
        data: data?.map((p: any) => p.bookings) ?? [],
        borderColor: '#5569ff',
        backgroundColor: 'rgba(85,105,255,0.2)'
      },
      {
        label: 'Dialogs',
        data: data?.map((p: any) => p.dialogs_active) ?? [],
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34,197,94,0.2)'
      },
    ]
  };

  return (
    <div className="w-full">
      <Line data={chartData} options={{
        responsive: true,
        plugins: { legend: { labels: { color: '#e5e7eb' } } },
        scales: {
          x: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.06)' } },
          y: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.06)' } },
        }
      }} />
    </div>
  );
}
