"use client";
import useSWR from 'swr';
import { apiFetch } from '@/lib/api';
import { useState, useEffect } from 'react';

const fetcher = (u: string) => apiFetch(u).then(r => r.json());

export default function SettingsForms() {
  const { data: thresholds, mutate: mutT } = useSWR('/settings/thresholds', fetcher);
  const { data: general, mutate: mutG } = useSWR('/settings/general', fetcher);

  const [resp, setResp] = useState(10000);
  const [conv, setConv] = useState(0.3);
  const [hours, setHours] = useState('09:00-20:00');
  const [tz, setTz] = useState('UTC');

  useEffect(() => {
    if (thresholds) { setResp(thresholds.response_ms_threshold); setConv(thresholds.conversion_threshold); }
  }, [thresholds]);
  useEffect(() => {
    if (general) { setHours(general.business_hours); setTz(general.timezone); }
  }, [general]);

  async function saveThresholds() {
    await apiFetch('/settings/thresholds', { method: 'PUT', body: JSON.stringify({ response_ms_threshold: resp, conversion_threshold: conv }) });
    mutT();
  }
  async function saveGeneral() {
    await apiFetch('/settings/general', { method: 'PUT', body: JSON.stringify({ business_hours: hours, timezone: tz }) });
    mutG();
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card p-4 space-y-3">
        <div className="font-medium">Thresholds</div>
        <div>
          <div className="label mb-1">Response time threshold (ms)</div>
          <input className="input" type="number" value={resp} onChange={e => setResp(parseInt(e.target.value||'0'))} />
        </div>
        <div>
          <div className="label mb-1">Conversion threshold (0-1)</div>
          <input className="input" type="number" step="0.01" value={conv} onChange={e => setConv(parseFloat(e.target.value||'0'))} />
        </div>
        <button className="btn-primary" onClick={saveThresholds}>Save Thresholds</button>
      </div>
      <div className="card p-4 space-y-3">
        <div className="font-medium">General</div>
        <div>
          <div className="label mb-1">Business hours</div>
          <input className="input" value={hours} onChange={e => setHours(e.target.value)} />
        </div>
        <div>
          <div className="label mb-1">Timezone</div>
          <input className="input" value={tz} onChange={e => setTz(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={saveGeneral}>Save General</button>
      </div>
    </div>
  );
}
