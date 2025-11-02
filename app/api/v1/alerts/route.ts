import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const url = new URL(req.url);
  const since = url.searchParams.get('since');
  const t = getTenantStore(tId);
  let list = Array.from(t.alerts.values());
  if (since) list = list.filter(a => a.created_at >= since);
  list.sort((a,b) => b.created_at.localeCompare(a.created_at));
  return NextResponse.json(list);
}
