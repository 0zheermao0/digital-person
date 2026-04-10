import { ExternalWorkflowApiResponse, WorkflowData, WorkflowLog, WorkflowNode, WorkflowNodeStatus, WorkflowStatus } from '@/lib/types/workflow';

function normalizeNodeStatus(value: unknown): WorkflowNodeStatus {
  if (value === 'completed' || value === 'done' || value === 'success') return 'completed';
  if (value === 'running' || value === 'in_progress' || value === 'processing') return 'running';
  if (value === 'failed' || value === 'error') return 'failed';
  return 'pending';
}

function normalizeWorkflowStatus(value: unknown): WorkflowStatus {
  if (value === 'completed' || value === 'done' || value === 'success') return 'completed';
  if (value === 'running' || value === 'in_progress' || value === 'processing') return 'running';
  if (value === 'failed' || value === 'error') return 'failed';
  return 'idle';
}

function inferProgress(nodes: WorkflowNode[]): number {
  if (!nodes.length) return 0;
  return Math.round(nodes.reduce((sum, node) => sum + node.progress, 0) / nodes.length);
}

function mapLogs(rawLogs: unknown): WorkflowLog[] {
  if (!Array.isArray(rawLogs)) return [];
  return rawLogs.map((log, index) => {
    const item = (log ?? {}) as Record<string, unknown>;
    const level = item.level;
    return {
      id: String(item.id ?? `log-${index + 1}`),
      timestamp: String(item.timestamp ?? item.time ?? new Date(Date.now() - (rawLogs.length - index) * 60000).toISOString()),
      level: level === 'success' || level === 'warning' || level === 'error' ? level : 'info',
      message: String(item.message ?? item.text ?? `执行步骤 ${index + 1}`),
    };
  });
}

/**
 * Adapts an arbitrary external API response into the canonical WorkflowData format.
 * Handles various field naming conventions (camelCase, snake_case, Chinese keys, etc.)
 * and normalizes status values, progress percentages, and timestamps.
 */
export function adaptExternalWorkflow(raw: ExternalWorkflowApiResponse, id: string): WorkflowData {
  const source = raw as Record<string, unknown>;

  // Drill into common nesting patterns: { data: ... }, { result: ... }, { workflow: ... }
  const drillableKeys = ['data', 'result', 'workflow', 'payload', 'body'];
  let innerSource = source;
  for (const key of drillableKeys) {
    const candidate = source[key];
    if (candidate && typeof candidate === 'object' && !Array.isArray(candidate) && !(candidate instanceof Date)) {
      // Only drill if the inner object has workflow-like fields
      const candidateObj = candidate as Record<string, unknown>;
      if (
        'nodes' in candidateObj || 'steps' in candidateObj || 'status' in candidateObj || 'name' in candidateObj || 'title' in candidateObj
      ) {
        innerSource = candidateObj;
        break;
      }
    }
  }

  const rawNodes = Array.isArray(innerSource.nodes)
    ? innerSource.nodes
    : Array.isArray(innerSource.steps)
      ? innerSource.steps
      : Array.isArray(innerSource.data) && (innerSource.data as unknown[]).every((item) => typeof item === 'object')
        ? (innerSource.data as unknown[])
        : Array.isArray(source.nodes)
          ? source.nodes
          : Array.isArray(source.steps)
            ? source.steps
            : [];

  const nodes: WorkflowNode[] = rawNodes.map((node, index) => {
    const item = (node ?? {}) as Record<string, unknown>;
    return {
      id: String(item.id ?? item.key ?? item.nodeId ?? `node-${index + 1}`),
      title: String(item.title ?? item.name ?? item.label ?? `步骤 ${index + 1}`),
      description: String(item.description ?? item.detail ?? item.remark ?? item.desc ?? '暂无描述'),
      status: normalizeNodeStatus(item.status ?? item.state),
      progress: Number(item.progress ?? item.percent ?? item.percentage ?? (normalizeNodeStatus(item.status ?? item.state) === 'completed' ? 100 : normalizeNodeStatus(item.status ?? item.state) === 'running' ? 50 : 0)),
      startedAt: item.startedAt ? String(item.startedAt) : item.startTime ? String(item.startTime) : undefined,
      endedAt: item.endedAt ? String(item.endedAt) : item.endTime ? String(item.endTime) : undefined,
    };
  });

  const logs = mapLogs(innerSource.logs ?? innerSource.events ?? innerSource.records ?? source.logs ?? source.events);

  const currentNode =
    nodes.find((node) => node.status === 'running') ??
    nodes.find((node) => node.status === 'pending') ??
    nodes[nodes.length - 1];

  return {
    id,
    name: String(innerSource.name ?? innerSource.title ?? source.name ?? source.title ?? '外部工作流'),
    status: normalizeWorkflowStatus(innerSource.status ?? innerSource.state ?? source.status),
    progress: Number(innerSource.progress ?? innerSource.percent ?? innerSource.percentage ?? source.progress ?? inferProgress(nodes)),
    currentNodeId: String(innerSource.currentNodeId ?? innerSource.currentNode ?? innerSource.activeNodeId ?? currentNode?.id ?? 'node-1'),
    updatedAt: String(innerSource.updatedAt ?? innerSource.updateTime ?? innerSource.modifiedAt ?? source.updatedAt ?? new Date().toISOString()),
    source: 'external',
    nodes,
    logs,
  };
}

export function createMockWorkflow(id: string): WorkflowData {
  return {
    id,
    name: '电网巡检任务处理',
    status: 'running',
    progress: 68,
    currentNodeId: 'node-3',
    updatedAt: new Date().toISOString(),
    source: 'mock',
    nodes: [
      {
        id: 'node-1',
        title: '接收任务',
        description: '接收用户巡检请求并校验参数',
        status: 'completed',
        progress: 100,
        startedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        endedAt: new Date(Date.now() - 1000 * 60 * 13).toISOString(),
      },
      {
        id: 'node-2',
        title: '解析工单',
        description: '分析工单内容与目标区域',
        status: 'completed',
        progress: 100,
        startedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
        endedAt: new Date(Date.now() - 1000 * 60 * 9).toISOString(),
      },
      {
        id: 'node-3',
        title: '路径规划',
        description: '根据当前设备分布生成巡检路径，并评估风险点位',
        status: 'running',
        progress: 68,
        startedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
      },
      {
        id: 'node-4',
        title: '执行反馈汇总',
        description: '汇总执行结果并生成最终报告',
        status: 'pending',
        progress: 0,
      },
    ],
    logs: [
      { id: 'log-1', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), level: 'info', message: '[BOOT] 工作流实例已创建，正在申请调度资源...' },
      { id: 'log-2', timestamp: new Date(Date.now() - 1000 * 60 * 13).toISOString(), level: 'success', message: '[OK] 任务参数校验通过，目标区域锁定为 A-17 供电区。' },
      { id: 'log-3', timestamp: new Date(Date.now() - 1000 * 60 * 11).toISOString(), level: 'info', message: '[PARSE] 已完成工单拆解，识别 4 个关键设备节点。' },
      { id: 'log-4', timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(), level: 'warning', message: '[RISK] 北侧线路存在高负载波动，路径规划已自动增加避让策略。' },
      { id: 'log-5', timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(), level: 'info', message: '[PLAN] 正在计算最优巡检顺序与回传策略...' },
      { id: 'log-6', timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(), level: 'info', message: '[STREAM] 当前步骤 node-3 进度 68%，等待下一批执行反馈。' },
    ],
  };
}