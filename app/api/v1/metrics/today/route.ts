import { NextResponse } from 'next/server';
import { tenantIdFrom } from '../../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: Request) {
  const tId = tenantIdFrom(req as any);
  const t = getTenantStore(tId);
  return NextResponse.json(t.metricsToday);
}
