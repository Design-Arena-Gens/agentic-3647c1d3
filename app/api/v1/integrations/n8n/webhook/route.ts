import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../../_util';
import { broadcastTenant, getTenantStore } from '@/lib/server/store';

export async function POST(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const body = await req.json();
  // Minimal handler: accept booking or conversation event
  if (body.type === 'booking.created') {
    const b = body.data;
    t.bookings.set(b.external_id, { ...b, tenantId: tId });
    broadcastTenant(tId, 'booking.created', b);
  }
  if (body.type === 'alert') {
    const id = `a_${Date.now()}`;
    const alert = { id, tenantId: tId, type: 'system' as const, message: body.message || 'n8n alert', created_at: new Date().toISOString(), acked: false };
    t.alerts.set(id, alert);
    broadcastTenant(tId, 'alert.created', alert);
  }
  return NextResponse.json({ ok: true });
}
