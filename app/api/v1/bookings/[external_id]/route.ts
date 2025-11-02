import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest, { params }: { params: { external_id: string } }) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const b = t.bookings.get(params.external_id);
  if (!b) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json(b);
}
