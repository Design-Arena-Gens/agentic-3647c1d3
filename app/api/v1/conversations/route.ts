import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../_util';
import { getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest) {
  const tId = tenantIdFrom(req);
  const url = new URL(req.url);
  const status = url.searchParams.get('status');
  const escalated = url.searchParams.get('escalated');
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const t = getTenantStore(tId);
  let list = Array.from(t.conversations.values());
  if (status) list = list.filter(c => c.status === status);
  if (escalated != null) list = list.filter(c => c.escalated === (escalated === 'true'));
  if (from) list = list.filter(c => c.startedAt >= from);
  if (to) list = list.filter(c => c.startedAt <= to);
  list.sort((a,b) => b.updatedAt.localeCompare(a.updatedAt));
  return NextResponse.json(list);
}
