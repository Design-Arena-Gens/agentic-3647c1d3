import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../../../_util';
import { broadcastTenant, getTenantStore } from '@/lib/server/store';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const a = t.alerts.get(params.id);
  if (!a) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  a.acked = true;
  t.alerts.set(a.id, a);
  broadcastTenant(tId, 'alert.acked', a);
  return NextResponse.json({ ok: true, alert: a });
}
