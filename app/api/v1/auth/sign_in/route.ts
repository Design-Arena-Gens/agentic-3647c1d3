import { NextRequest, NextResponse } from 'next/server';
import { getTenantStore, issueToken } from '@/lib/server/store';

export async function POST(req: NextRequest) {
  const { email, password, tenant_id } = await req.json();
  const tenantId = tenant_id || process.env.DEFAULT_TENANT_ID || 'demo-tenant';
  getTenantStore(tenantId); // ensure tenant exists
  // For MVP any email/password accepted; Owner role if email contains 'owner'
  const role = email?.includes('admin') ? 'Admin' : email?.includes('owner') ? 'Owner' : 'Staff';
  const user = { id: `u_${role.toLowerCase()}`, email, name: role, role: role as any, tenantId };
  const token = issueToken(user);
  return NextResponse.json({ token, user });
}
