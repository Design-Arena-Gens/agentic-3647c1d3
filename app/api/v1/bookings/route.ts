import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const url = new URL(req.url);
  const status = url.searchParams.get('status');
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const t = getTenantStore(tId);
  let list = Array.from(t.bookings.values());
  if (status) list = list.filter(b => b.status === status);
  if (from) list = list.filter(b => b.time >= from);
  if (to) list = list.filter(b => b.time <= to);
  list.sort((a,b) => a.time.localeCompare(b.time));
  return NextResponse.json(list);
}
