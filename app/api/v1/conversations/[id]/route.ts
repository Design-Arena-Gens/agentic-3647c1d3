import { NextRequest, NextResponse } from 'next/server';
import { tenantIdFrom } from '../../_util';
import { broadcastTenant, getTenantStore } from '@/lib/server/store';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const c = t.conversations.get(params.id);
  if (!c) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json(c);
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const tId = tenantIdFrom(req);
  const t = getTenantStore(tId);
  const c = t.conversations.get(params.id);
  if (!c) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const body = await req.json();
  if (body.status) c.status = body.status;
  if (typeof body.escalated === 'boolean') c.escalated = body.escalated;
  c.updatedAt = new Date().toISOString();
  t.conversations.set(c.id, c);
  broadcastTenant(tId, 'conversation.updated', c);
  return NextResponse.json(c);
}
