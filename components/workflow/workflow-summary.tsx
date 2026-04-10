import { WorkflowData } from '@/lib/types/workflow';

const statusLabelMap: Record<WorkflowData['status'], string> = {
  idle: '待启动',
  running: '执行中',
  completed: '已完成',
  failed: '异常',
};

export function WorkflowSummary({ workflow }: { workflow: WorkflowData }) {
  const completedCount = workflow.nodes.filter((node) => node.status === 'completed').length;
  const runningNode = workflow.nodes.find((node) => node.id === workflow.currentNodeId);

  return (
    <div className="glass-panel rounded-[28px] p-5">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-sky-100/55">Workflow Overview</div>
          <h2 className="mt-2 text-2xl font-semibold text-white">{workflow.name}</h2>
          <p className="mt-2 text-sm text-sky-100/60">
            状态：{statusLabelMap[workflow.status]} · 最近更新：{new Date(workflow.updatedAt).toLocaleString('zh-CN')}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[520px]">
          <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-sky-100/45">总体进度</div>
            <div className="mt-2 text-2xl font-semibold text-white">{workflow.progress}%</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-500" style={{ width: `${workflow.progress}%` }} />
            </div>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-sky-100/45">已完成节点</div>
            <div className="mt-2 text-2xl font-semibold text-white">{completedCount}/{workflow.nodes.length}</div>
            <div className="mt-2 text-sm text-sky-100/60">当前高亮：{runningNode?.title ?? '—'}</div>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-sky-100/45">当前阶段</div>
            <div className="mt-2 text-2xl font-semibold text-white">{runningNode?.title ?? '任务总览'}</div>
            <div className="mt-2 text-sm text-sky-100/60">同步展示关键节点进度、状态变化与执行日志</div>
          </div>
        </div>
      </div>
    </div>
  );
}
