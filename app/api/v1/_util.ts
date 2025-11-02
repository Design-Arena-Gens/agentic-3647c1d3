import { NextRequest } from 'next/server';
import { userFromToken } from '@/lib/server/store';

export function tenantIdFrom(req: NextRequest): string {
  const url = new URL(req.url);
  return req.headers.get('x-tenant-id') || url.searchParams.get('tenant_id') || process.env.DEFAULT_TENANT_ID || 'demo-tenant';
}

export function authUserFrom(req: NextRequest) {
  const auth = req.headers.get('authorization');
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
  return userFromToken(token);
}
