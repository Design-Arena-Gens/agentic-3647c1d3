import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../_util';
import { broadcastTenant, getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  return NextResponse.json(t.thresholds);
}

export async function PUT(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const body = await req.json();
  t.thresholds = { ...t.thresholds, ...body };
  broadcastTenant(tId, 'settings.thresholds.updated', t.thresholds);
  return NextResponse.json(t.thresholds);
}
