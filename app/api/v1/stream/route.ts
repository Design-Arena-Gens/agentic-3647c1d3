import { NextRequest } from 'next/server';
import { sseEmitter } from '@/lib/server/store';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const tenantId = url.searchParams.get('tenant_id') || process.env.DEFAULT_TENANT_ID || 'demo-tenant';

  const stream = new ReadableStream({
    start(controller) {
      function send(data: any) {
        controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(data)}\n\n`));
      }
      const onEvent = (payload: any) => send(payload);
      const key = `sse:${tenantId}`;
      sseEmitter.on(key, onEvent);
      // keepalive
      const ping = setInterval(() => send({ event: 'ping', data: Date.now() }), 15000);
      send({ event: 'connected', data: Date.now() });
      controller.enqueue(new TextEncoder().encode(': connected\n\n'));

      return () => {
        clearInterval(ping);
        sseEmitter.off(key, onEvent);
      };
    },
    cancel() {}
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
