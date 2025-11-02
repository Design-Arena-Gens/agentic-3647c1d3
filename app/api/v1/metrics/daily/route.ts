import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const url = new URL(req.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const t = getTenantStore(tId);
  let data = t.metricsDaily;
  if (from) data = data.filter(d => d.date >= from);
  if (to) data = data.filter(d => d.date <= to);
  return NextResponse.json(data);
}
