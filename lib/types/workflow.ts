export type WorkflowStatus = 'idle' | 'running' | 'completed' | 'failed';
export type WorkflowNodeStatus = 'pending' | 'running' | 'completed' | 'failed';
export type WorkflowLogLevel = 'info' | 'success' | 'warning' | 'error';

export interface WorkflowNode {
  id: string;
  title: string;
  description: string;
  status: WorkflowNodeStatus;
  progress: number;
  startedAt?: string;
  endedAt?: string;
}

export interface WorkflowLog {
  id: string;
  timestamp: string;
  level: WorkflowLogLevel;
  message: string;
}

export interface WorkflowData {
  id: string;
  name: string;
  status: WorkflowStatus;
  progress: number;
  currentNodeId: string;
  updatedAt: string;
  source?: 'mock' | 'external';
  nodes: WorkflowNode[];
  logs: WorkflowLog[];
}

export interface WorkflowResponse {
  ok: boolean;
  data?: WorkflowData;
  error?: {
    code: string;
    message: string;
  };
}

export interface WorkflowQueryParams {
  sourceUrl?: string;
  mode?: 'mock' | 'external' | 'auto';
  name?: string;
  status?: string;
  progress?: string | number;
  currentNodeId?: string;
}

export interface ExternalWorkflowApiResponse {
  [key: string]: unknown;
}
