"use client";
import { useEffect, useState } from 'react';
import { openSSE } from '@/lib/api';

export default function RealtimeBadge() {
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    const es = openSSE(() => setConnected(true));
    es.onerror = () => setConnected(false);
    return () => es.close();
  }, []);
  return (
    <div className={`text-xs px-2 py-1 rounded ${connected ? 'bg-emerald-700/40 text-emerald-200' : 'bg-neutral-800 text-neutral-400'}`}>
      {connected ? 'Realtime: live' : 'Realtime: reconnecting'}
    </div>
  );
}
