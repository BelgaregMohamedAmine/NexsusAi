
export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  ANALYTICS = 'ANALYTICS',
  DATA_MANAGEMENT = 'DATA_MANAGEMENT',
  SETTINGS = 'SETTINGS'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'member' | 'viewer';
}

export interface Workspace {
  id: string;
  name: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  status: 'active' | 'maintenance';
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'alert' | 'success';
  time: string;
  isRead: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  chartData?: any[];
}

export interface DataRecord {
  id: string;
  label: string;
  category: string;
  value: number;
  date: string;
  status: 'synced' | 'pending' | 'error';
}
