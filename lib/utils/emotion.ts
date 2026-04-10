import { AgentState } from '@/lib/types/chat';

const happyKeywords = ['完成', '成功', '已处理', '好的', '可以', '没问题', '正常'];
const warningKeywords = ['注意', '风险', '告警', '异常', '建议', '谨慎'];

export function inferAgentStateFromText(text: string): AgentState {
  if (!text) return 'idle';
  if (warningKeywords.some((k) => text.includes(k))) return 'warning';
  if (happyKeywords.some((k) => text.includes(k))) return 'happy';
  return 'speaking';
}
