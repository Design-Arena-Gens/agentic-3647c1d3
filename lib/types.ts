export type Role = 'Owner' | 'Staff' | 'Admin' | 'SuperAdmin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  tenantId: string;
}

export interface MetricsToday {
  dialogs_active: number;
  conversion: number; // 0..1
  bookings: number;
  avg_response_ms: number;
}

export interface MetricsDailyPoint {
  date: string; // YYYY-MM-DD
  dialogs_active: number;
  conversion: number;
  bookings: number;
  avg_response_ms: number;
}

export type ConversationStatus = 'open' | 'pending' | 'closed';

export interface Conversation {
  id: string;
  tenantId: string;
  status: ConversationStatus;
  escalated: boolean;
  startedAt: string;
  updatedAt: string;
  customerName: string;
  lastMessage: string;
}

export interface Booking {
  external_id: string;
  tenantId: string;
  customerName: string;
  service: string;
  time: string;
  status: 'new' | 'confirmed' | 'cancelled' | 'completed';
}

export interface Alert {
  id: string;
  tenantId: string;
  type: 'sla' | 'conversion' | 'system' | 'telegram';
  message: string;
  created_at: string;
  acked: boolean;
}

export interface ThresholdSettings {
  response_ms_threshold: number;
  conversion_threshold: number; // 0..1
}

export interface GeneralSettings {
  business_hours: string;
  timezone: string;
}
