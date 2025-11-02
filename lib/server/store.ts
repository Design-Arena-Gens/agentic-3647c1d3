import { Alert, Booking, Conversation, MetricsDailyPoint, MetricsToday, ThresholdSettings, GeneralSettings, User } from '@/lib/types';
import { EventEmitter } from 'events';

const emitter = new EventEmitter();
emitter.setMaxListeners(1000);

export const sseEmitter = emitter;

export type DB = {
  users: Map<string, User>; // key: id
  tokens: Map<string, User>; // key: token
  byTenant: Map<string, {
    metricsToday: MetricsToday;
    metricsDaily: MetricsDailyPoint[];
    conversations: Map<string, Conversation>;
    bookings: Map<string, Booking>;
    alerts: Map<string, Alert>;
    thresholds: ThresholdSettings;
    general: GeneralSettings;
  }>
}

const db: DB = {
  users: new Map(),
  tokens: new Map(),
  byTenant: new Map(),
};

function seedOnce() {
  if (db.byTenant.size > 0) return;
  const tenantId = process.env.DEFAULT_TENANT_ID || 'demo-tenant';
  const today: MetricsToday = {
    dialogs_active: 7,
    conversion: 0.32,
    bookings: 12,
    avg_response_ms: 8400,
  };
  const days: MetricsDailyPoint[] = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return {
      date: d.toISOString().slice(0, 10),
      dialogs_active: Math.floor(5 + Math.random() * 10),
      conversion: 0.2 + Math.random() * 0.3,
      bookings: Math.floor(5 + Math.random() * 15),
      avg_response_ms: 5000 + Math.floor(Math.random() * 10000),
    };
  });
  const conversations = new Map<string, Conversation>();
  for (let i = 0; i < 20; i++) {
    const id = `c_${i + 1}`;
    conversations.set(id, {
      id,
      tenantId,
      status: i % 7 === 0 ? 'pending' : i % 5 === 0 ? 'closed' : 'open',
      escalated: i % 6 === 0,
      startedAt: new Date(Date.now() - i * 3600_000).toISOString(),
      updatedAt: new Date(Date.now() - i * 1800_000).toISOString(),
      customerName: `Customer ${i + 1}`,
      lastMessage: 'Hi, I would like to book a service.'
    });
  }
  const bookings = new Map<string, Booking>();
  for (let i = 0; i < 12; i++) {
    const external_id = `b_${1000 + i}`;
    bookings.set(external_id, {
      external_id,
      tenantId,
      customerName: `Customer ${i + 1}`,
      service: ['Haircut', 'Manicure', 'Pedicure', 'Makeup'][i % 4],
      time: new Date(Date.now() + i * 7200_000).toISOString(),
      status: ['new', 'confirmed', 'cancelled', 'completed'][i % 4] as Booking['status'],
    });
  }
  const alerts = new Map<string, Alert>();
  for (let i = 0; i < 5; i++) {
    const id = `a_${i + 1}`;
    alerts.set(id, {
      id,
      tenantId,
      type: i % 2 === 0 ? 'sla' : 'conversion',
      message: i % 2 === 0 ? 'SLA risk: response time rising' : 'Conversion dropped below threshold',
      created_at: new Date(Date.now() - i * 600_000).toISOString(),
      acked: i % 3 === 0,
    });
  }

  db.byTenant.set(tenantId, {
    metricsToday: today,
    metricsDaily: days,
    conversations,
    bookings,
    alerts,
    thresholds: { response_ms_threshold: 10_000, conversion_threshold: 0.3 },
    general: { business_hours: '09:00-20:00', timezone: 'Europe/Moscow' }
  });

  const owner: User = { id: 'u_owner', email: 'owner@demo.local', name: 'Owner', role: 'Owner', tenantId };
  db.users.set(owner.id, owner);
}

seedOnce();

export function getTenantStore(tenantId: string) {
  if (!db.byTenant.has(tenantId)) {
    db.byTenant.set(tenantId, {
      metricsToday: { dialogs_active: 0, conversion: 0, bookings: 0, avg_response_ms: 0 },
      metricsDaily: [],
      conversations: new Map(),
      bookings: new Map(),
      alerts: new Map(),
      thresholds: { response_ms_threshold: 10000, conversion_threshold: 0.3 },
      general: { business_hours: '09:00-20:00', timezone: 'UTC' },
    });
  }
  return db.byTenant.get(tenantId)!;
}

export function issueToken(user: User): string {
  const token = Buffer.from(JSON.stringify({
    sub: user.id,
    role: user.role,
    tenantId: user.tenantId,
    iat: Date.now()
  })).toString('base64url');
  db.tokens.set(token, user);
  return token;
}

export function userFromToken(token?: string | null): User | null {
  if (!token) return null;
  return db.tokens.get(token) || null;
}

export function broadcastTenant(tenantId: string, event: string, data: unknown) {
  sseEmitter.emit(`sse:${tenantId}`, { event, data });
}
