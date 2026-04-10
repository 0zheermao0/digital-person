import { WorkflowData, WorkflowNode } from '@/lib/types/workflow';

function cloneNode(node: WorkflowNode, patch: Partial<WorkflowNode>): WorkflowNode {
  return { ...node, ...patch };
}

export function createWorkflowDemoSnapshots(id = 'wf-001'): WorkflowData[] {
  const now = Date.now();
  const nodes: WorkflowNode[] = [
    {
      id: 'node-1',
      title: '接收任务',
      description: '接收巡检请求，完成任务参数校验与实例初始化。',
      status: 'pending',
      progress: 0,
    },
    {
      id: 'node-2',
      title: '解析工单',
      description: '拆解工单目标区域、设备范围与优先级。',
      status: 'pending',
      progress: 0,
    },
    {
      id: 'node-3',
      title: '路径规划',
      description: '生成巡检路径，并综合评估风险规避策略。',
      status: 'pending',
      progress: 0,
    },
    {
      id: 'node-4',
      title: '执行反馈汇总',
      description: '汇总执行结果，生成可汇报的阶段性结论。',
      status: 'pending',
      progress: 0,
    },
  ];

  return [
    {
      id,
      name: '电网巡检任务处理',
      status: 'running',
      progress: 12,
      currentNodeId: 'node-1',
      updatedAt: new Date(now - 1000 * 60 * 5).toISOString(),
      source: 'external',
      nodes: [
        cloneNode(nodes[0], { status: 'running', progress: 28, startedAt: new Date(now - 1000 * 60 * 5).toISOString() }),
        nodes[1],
        nodes[2],
        nodes[3],
      ],
      logs: [
        { id: 'log-1', timestamp: new Date(now - 1000 * 60 * 5).toISOString(), level: 'info', message: '[BOOT] 已创建工作流实例，正在初始化任务资源。' },
        { id: 'log-2', timestamp: new Date(now - 1000 * 60 * 4.5).toISOString(), level: 'info', message: '[INIT] 正在校验工单参数与目标区域合法性。' },
      ],
    },
    {
      id,
      name: '电网巡检任务处理',
      status: 'running',
      progress: 34,
      currentNodeId: 'node-2',
      updatedAt: new Date(now - 1000 * 60 * 4).toISOString(),
      source: 'external',
      nodes: [
        cloneNode(nodes[0], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 5).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 4.2).toISOString(),
        }),
        cloneNode(nodes[1], { status: 'running', progress: 46, startedAt: new Date(now - 1000 * 60 * 4).toISOString() }),
        nodes[2],
        nodes[3],
      ],
      logs: [
        { id: 'log-1', timestamp: new Date(now - 1000 * 60 * 5).toISOString(), level: 'info', message: '[BOOT] 已创建工作流实例，正在初始化任务资源。' },
        { id: 'log-2', timestamp: new Date(now - 1000 * 60 * 4.5).toISOString(), level: 'success', message: '[OK] 工单参数校验通过，已锁定目标供电区域。' },
        { id: 'log-3', timestamp: new Date(now - 1000 * 60 * 4).toISOString(), level: 'info', message: '[PARSE] 正在拆解工单并识别关键设备节点。' },
      ],
    },
    {
      id,
      name: '电网巡检任务处理',
      status: 'running',
      progress: 68,
      currentNodeId: 'node-3',
      updatedAt: new Date(now - 1000 * 60 * 2.5).toISOString(),
      source: 'external',
      nodes: [
        cloneNode(nodes[0], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 5).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 4.2).toISOString(),
        }),
        cloneNode(nodes[1], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 4).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 3).toISOString(),
        }),
        cloneNode(nodes[2], { status: 'running', progress: 68, startedAt: new Date(now - 1000 * 60 * 2.8).toISOString() }),
        nodes[3],
      ],
      logs: [
        { id: 'log-1', timestamp: new Date(now - 1000 * 60 * 5).toISOString(), level: 'info', message: '[BOOT] 已创建工作流实例，正在初始化任务资源。' },
        { id: 'log-2', timestamp: new Date(now - 1000 * 60 * 4.5).toISOString(), level: 'success', message: '[OK] 工单参数校验通过，已锁定目标供电区域。' },
        { id: 'log-3', timestamp: new Date(now - 1000 * 60 * 3.5).toISOString(), level: 'success', message: '[OK] 工单拆解完成，识别到 4 个关键设备节点。' },
        { id: 'log-4', timestamp: new Date(now - 1000 * 60 * 2.8).toISOString(), level: 'info', message: '[PLAN] 正在生成巡检路径并计算最优顺序。' },
        { id: 'log-5', timestamp: new Date(now - 1000 * 60 * 2.4).toISOString(), level: 'warning', message: '[RISK] 北侧线路存在负载波动，已自动提高规避权重。' },
      ],
    },
    {
      id,
      name: '电网巡检任务处理',
      status: 'running',
      progress: 88,
      currentNodeId: 'node-4',
      updatedAt: new Date(now - 1000 * 60 * 1).toISOString(),
      source: 'external',
      nodes: [
        cloneNode(nodes[0], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 5).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 4.2).toISOString(),
        }),
        cloneNode(nodes[1], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 4).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 3).toISOString(),
        }),
        cloneNode(nodes[2], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 2.8).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 1.4).toISOString(),
        }),
        cloneNode(nodes[3], { status: 'running', progress: 52, startedAt: new Date(now - 1000 * 60 * 1).toISOString() }),
      ],
      logs: [
        { id: 'log-1', timestamp: new Date(now - 1000 * 60 * 5).toISOString(), level: 'info', message: '[BOOT] 已创建工作流实例，正在初始化任务资源。' },
        { id: 'log-2', timestamp: new Date(now - 1000 * 60 * 4.5).toISOString(), level: 'success', message: '[OK] 工单参数校验通过，已锁定目标供电区域。' },
        { id: 'log-3', timestamp: new Date(now - 1000 * 60 * 3.5).toISOString(), level: 'success', message: '[OK] 工单拆解完成，识别到 4 个关键设备节点。' },
        { id: 'log-4', timestamp: new Date(now - 1000 * 60 * 2.8).toISOString(), level: 'info', message: '[PLAN] 正在生成巡检路径并计算最优顺序。' },
        { id: 'log-5', timestamp: new Date(now - 1000 * 60 * 2.4).toISOString(), level: 'warning', message: '[RISK] 北侧线路存在负载波动，已自动提高规避权重。' },
        { id: 'log-6', timestamp: new Date(now - 1000 * 60 * 1.5).toISOString(), level: 'success', message: '[OK] 路径规划完成，准备汇总执行反馈。' },
        { id: 'log-7', timestamp: new Date(now - 1000 * 60 * 1).toISOString(), level: 'info', message: '[REPORT] 正在汇总阶段性结果并生成简报。' },
      ],
    },
    {
      id,
      name: '电网巡检任务处理',
      status: 'completed',
      progress: 100,
      currentNodeId: 'node-4',
      updatedAt: new Date(now).toISOString(),
      source: 'external',
      nodes: [
        cloneNode(nodes[0], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 5).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 4.2).toISOString(),
        }),
        cloneNode(nodes[1], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 4).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 3).toISOString(),
        }),
        cloneNode(nodes[2], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 2.8).toISOString(),
          endedAt: new Date(now - 1000 * 60 * 1.4).toISOString(),
        }),
        cloneNode(nodes[3], {
          status: 'completed',
          progress: 100,
          startedAt: new Date(now - 1000 * 60 * 1).toISOString(),
          endedAt: new Date(now).toISOString(),
        }),
      ],
      logs: [
        { id: 'log-1', timestamp: new Date(now - 1000 * 60 * 5).toISOString(), level: 'info', message: '[BOOT] 已创建工作流实例，正在初始化任务资源。' },
        { id: 'log-2', timestamp: new Date(now - 1000 * 60 * 4.5).toISOString(), level: 'success', message: '[OK] 工单参数校验通过，已锁定目标供电区域。' },
        { id: 'log-3', timestamp: new Date(now - 1000 * 60 * 3.5).toISOString(), level: 'success', message: '[OK] 工单拆解完成，识别到 4 个关键设备节点。' },
        { id: 'log-4', timestamp: new Date(now - 1000 * 60 * 2.8).toISOString(), level: 'info', message: '[PLAN] 正在生成巡检路径并计算最优顺序。' },
        { id: 'log-5', timestamp: new Date(now - 1000 * 60 * 2.4).toISOString(), level: 'warning', message: '[RISK] 北侧线路存在负载波动，已自动提高规避权重。' },
        { id: 'log-6', timestamp: new Date(now - 1000 * 60 * 1.5).toISOString(), level: 'success', message: '[OK] 路径规划完成，准备汇总执行反馈。' },
        { id: 'log-7', timestamp: new Date(now - 1000 * 60 * 1).toISOString(), level: 'info', message: '[REPORT] 正在汇总阶段性结果并生成简报。' },
        { id: 'log-8', timestamp: new Date(now).toISOString(), level: 'success', message: '[DONE] 工作流已完成，所有节点执行正常。' },
      ],
    },
  ];
}
