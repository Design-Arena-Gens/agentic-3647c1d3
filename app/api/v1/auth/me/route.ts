import { NextRequest, NextResponse } from 'next/server';
import { authUserFrom } from '../../_util';

export async function GET(req: NextRequest) {
  const user = authUserFrom(req);
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json({ user });
}
