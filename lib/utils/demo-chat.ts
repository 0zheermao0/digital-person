import { AgentState } from '@/lib/types/chat';

export interface QuickPromptTemplate {
  id: string;
  title: string;
  prompt: string;
  preview: string;
}

export interface AgentReply {
  content: string;
  state: AgentState;
}

export const quickPromptTemplates: QuickPromptTemplate[] = [
  {
    id: 'inspection-overview',
    title: '巡检总览',
    prompt: '请总结当前电网巡检任务的整体情况，并给出值班人员关注重点。',
    preview: '汇总任务状态与关注重点',
  },
  {
    id: 'risk-warning',
    title: '风险预警',
    prompt: '请分析当前任务中的风险点，并给出处置优先级建议。',
    preview: '识别高风险节点与处置顺序',
  },
  {
    id: 'dispatch-advice',
    title: '调度建议',
    prompt: '结合当前执行进度，给出下一步调度与资源安排建议。',
    preview: '生成下一步调度建议',
  },
  {
    id: 'handover-note',
    title: '交接摘要',
    prompt: '请生成一份适合班组交接的简明摘要。',
    preview: '输出班组交接摘要',
  },
];

function containsAny(input: string, keywords: string[]) {
  return keywords.some((keyword) => input.includes(keyword));
}

export function generateAgentReply(input: string): AgentReply {
  const normalized = input.trim();

  if (containsAny(normalized, ['风险', '告警', '预警', '异常'])) {
    return {
      state: 'warning',
      content:
        '分析结果如下：\n\n1. 当前主要风险集中在高负载波动线路与回传链路稳定性。\n2. 建议优先核查北侧线路负载阈值，并对关键节点保持 5 分钟级别监控。\n3. 若现场反馈继续波动，应立即切换至备用巡检路径并通知值班调度。',
    };
  }

  if (containsAny(normalized, ['总结', '总览', '整体情况', '巡检任务'])) {
    return {
      state: 'happy',
      content:
        '当前任务运行平稳：工单接收与解析阶段已完成，路径规划正在推进，整体进度约 68%。\n\n建议值班人员重点关注：\n- 高负载设备区域\n- 路径规划阶段的风险规避策略\n- 执行反馈回传时效\n\n如需，可进一步输出巡检简报、风险排序或交接摘要。',
    };
  }

  if (containsAny(normalized, ['调度', '资源', '下一步', '安排建议'])) {
    return {
      state: 'speaking',
      content:
        '下一步建议如下：\n\n- 调度侧：预留 1 组现场复核资源，保障异常点位可快速转人工。\n- 系统侧：保持路径规划任务优先级，避免低优先级工单争抢算力。\n- 汇报侧：在进入"执行反馈汇总"前，提前准备阶段性结论，缩短决策等待时间。',
    };
  }

  if (containsAny(normalized, ['交接', '摘要', '班组'])) {
    return {
      state: 'happy',
      content:
        '班组交接摘要：\n\n- 当前任务：电网巡检任务处理\n- 整体状态：运行中\n- 当前阶段：路径规划\n- 已完成节点：接收任务、解析工单\n- 待关注事项：高负载波动线路、执行反馈稳定性\n- 建议后续动作：继续监控规划结果并准备汇总报告\n\n如用于汇报，可进一步压缩为 1 分钟口径。',
    };
  }

  return {
    state: 'speaking',
    content: `已收到你的请求：“${normalized}”。\n\n正在检索任务状态与设备数据，请稍候……如需调整问题范围，可继续补充。`,
  };
}