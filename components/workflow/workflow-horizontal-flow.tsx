import { WorkflowData, WorkflowNode } from '@/lib/types/workflow';
import { cn } from '@/lib/utils/cn';

function statusStyles(node: WorkflowNode, active: boolean) {
  switch (node.status) {
    case 'completed':
      return active
        ? 'border-emerald-200/40 bg-emerald-400/15 ring-1 ring-emerald-300/30'
        : 'border-emerald-200/20 bg-emerald-400/8';
    case 'running':
      return 'border-sky-200/40 bg-sky-400/12 ring-1 ring-sky-300/35 shadow-glow';
    case 'failed':
      return active
        ? 'border-rose-200/40 bg-rose-400/15 ring-1 ring-rose-300/30'
        : 'border-rose-200/20 bg-rose-400/8';
    default:
      return active
        ? 'border-white/20 bg-white/10 ring-1 ring-white/15'
        : 'border-white/10 bg-white/5';
  }
}

function nodeDotClass(status: WorkflowNode['status'], active: boolean) {
  if (status === 'completed') return 'border-emerald-100 bg-emerald-300';
  if (status === 'running') return 'border-sky-100 bg-sky-300 shadow-glow';
  if (status === 'failed') return 'border-rose-100 bg-rose-300';
  return active ? 'border-sky-100 bg-sky-200/80' : 'border-white/25 bg-white/10';
}

export function WorkflowHorizontalFlow({ workflow }: { workflow: WorkflowData }) {
  return (
    <div className="glass-panel rounded-[28px] p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <div className="text-lg font-semibold text-white">横向步骤流</div>
          <div className="mt-1 text-sm text-sky-100/60">当前节点将被高亮，并保持节点进度与状态同步。</div>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-sky-100/55">
          step flow
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-start gap-0 pr-4">
          {workflow.nodes.map((node, index) => {
            const active = workflow.currentNodeId === node.id;
            const isLast = index === workflow.nodes.length - 1;
            return (
              <div key={node.id} className="flex items-start">
                <div className="w-[280px]">
                  <div className="mb-3 flex items-center gap-3">
                    <div className={cn('h-4 w-4 rounded-full border', nodeDotClass(node.status, active))} />
                    <div className="text-xs uppercase tracking-[0.24em] text-sky-100/45">step {index + 1}</div>
                  </div>
                  <div className={cn('rounded-[24px] border p-4 transition', statusStyles(node, active))}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-base font-medium text-white">{node.title}</div>
                        <div className="mt-1 text-sm leading-6 text-sky-100/62">{node.description}</div>
                      </div>
                      <div className="rounded-full border border-white/10 bg-black/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-sky-100/60">
                        {node.status}
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between text-xs text-sky-100/55">
                        <span>节点进度</span>
                        <span>{node.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-500" style={{ width: `${node.progress}%` }} />
                      </div>
                    </div>
                    {(node.startedAt || node.endedAt) && (
                      <div className="mt-4 grid gap-1 text-xs text-sky-100/45">
                        {node.startedAt ? <div>开始：{new Date(node.startedAt).toLocaleString('zh-CN')}</div> : null}
                        {node.endedAt ? <div>结束：{new Date(node.endedAt).toLocaleString('zh-CN')}</div> : null}
                      </div>
                    )}
                  </div>
                </div>

                {!isLast && (
                  <div className="flex w-20 items-center justify-center px-3 pt-11">
                    <div className="relative h-[2px] w-full bg-white/10">
                      <div
                        className={cn(
                          'absolute inset-y-0 left-0 bg-gradient-to-r',
                          node.status === 'completed' || node.status === 'running'
                            ? 'from-cyan-300/90 to-sky-400/85'
                            : 'from-white/8 to-white/8',
                        )}
                        style={{ width: node.status === 'completed' ? '100%' : node.status === 'running' ? '68%' : '20%' }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
