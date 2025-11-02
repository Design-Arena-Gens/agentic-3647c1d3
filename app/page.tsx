import MetricsCards from '@/components/MetricsCards';
import MetricsChart from '@/components/MetricsChart';
import RealtimeBadge from '@/components/RealtimeBadge';

export default function Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <RealtimeBadge />
      </div>
      <MetricsCards />
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-medium">Daily Metrics</h2>
        </div>
        <MetricsChart />
      </div>
    </div>
  );
}
