import React from 'react';

export interface Task {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'failed';
  progress: number;
  startTime: string;
  duration: string;
}

export interface Plugin {
  name: string;
  version: string;
  status: 'active' | 'inactive' | 'pending';
  role: string;
  permission: string;
  route: string;
}

export interface AuditEvent {
  id: string;
  tenant: string;
  user: string;
  action: string;
  timestamp: string;
  risk: 'high' | 'medium' | 'low';
  details: string;
}

export type ViewType = 'login' | 'welcome' | 'tasks' | 'optimization' | 'trace' | 'plugins' | 'audit' | 'gatekeeper' | 'memory';
