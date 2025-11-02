export function apiFetch(path: string, init: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : undefined;
  const tenantId = typeof window !== 'undefined' ? (localStorage.getItem('tenant_id') || 'demo-tenant') : 'demo-tenant';
  return fetch(`/api/v1${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-tenant-id': tenantId,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}) as any,
    },
  });
}

export function openSSE(onMessage: (evt: MessageEvent) => void) {
  const tenantId = typeof window !== 'undefined' ? (localStorage.getItem('tenant_id') || 'demo-tenant') : 'demo-tenant';
  const es = new EventSource(`/api/v1/stream?tenant_id=${encodeURIComponent(tenantId)}`);
  es.onmessage = onMessage;
  return es;
}
