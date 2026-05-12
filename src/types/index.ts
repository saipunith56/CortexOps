export interface Asset {
  id: string;
  name: string;
  type: 'conveyor' | 'pump' | 'boiler' | 'vessel';
  status: 'normal' | 'warning' | 'critical' | 'offline';
  temperature: number;
  pressure: number;
  rpm: number;
  vibration: number;
  isCritical?: boolean;
}

export interface Alarm {
  id: string;
  assetId: string;
  assetName: string;
  message: string;
  priority: 'critical' | 'watch' | 'info';
  timestamp: number;
  group?: string;
  confidence?: number;
  acknowledged?: boolean;
}

export interface AlarmGroup {
  id: string;
  title: string;
  confidence: number;
  alarms: Alarm[];
  rootCause: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'copilot';
  content: string;
  timestamp: number;
}

export interface BuilderItem {
  id: string;
  type: 'kpi' | 'chart' | 'pump' | 'valve' | 'monitor' | 'alarm';
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  config?: Record<string, unknown>;
}

export interface User {
  name: string;
  email: string;
  role: 'Operator' | 'Maintenance' | 'Engineer' | 'Supervisor';
  avatar: string;
}

export type AppMode = 'normal' | 'emergency';
export type Page = 'login' | 'dashboard' | 'builder' | 'settings';
