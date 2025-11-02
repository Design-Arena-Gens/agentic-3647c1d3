import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../../_util';
import { broadcastTenant, getTenantStore } from '@/lib/server/store';

export async function POST(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const body = await req.json();
  const msg = body?.message?.text || body?.text || 'Telegram alert';
  const id = `a_${Date.now()}`;
  const alert = { id, tenantId: tId, type: 'telegram' as const, message: msg, created_at: new Date().toISOString(), acked: false };
  t.alerts.set(id, alert);
  broadcastTenant(tId, 'alert.created', alert);
  return NextResponse.json({ ok: true });
}
