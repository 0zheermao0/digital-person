import { WorkflowData, WorkflowNode } from '@/lib/types/workflow';
import { cn } from '@/lib/utils/cn';

function statusColor(node: WorkflowNode) {
  switch (node.status) {
    case 'completed':
      return 'border-emerald-300/30 bg-emerald-400/10';
    case 'running':
      return 'border-sky-300/30 bg-sky-400/10';
    case 'failed':
      return 'border-rose-300/30 bg-rose-400/10';
    default:
      return 'border-white/10 bg-white/5';
  }
}

export function WorkflowNodeList({ workflow }: { workflow: WorkflowData }) {
  return (
    <div className="glass-panel rounded-[28px] p-5">
      <div className="mb-4 text-lg font-semibold text-white">工作流节点</div>
      <div className="space-y-4">
        {workflow.nodes.map((node, index) => {
          const active = workflow.currentNodeId === node.id;
          return (
            <div key={node.id} className="flex gap-4">
              <div className="flex w-8 flex-col items-center">
                <div className={cn('mt-1 h-4 w-4 rounded-full border', active ? 'border-sky-100 bg-sky-300 shadow-glow' : 'border-white/20 bg-white/10')} />
                {index < workflow.nodes.length - 1 && <div className="mt-2 h-full w-px bg-white/10" />}
              </div>
              <div className={cn('flex-1 rounded-[24px] border p-4', statusColor(node), active && 'shadow-glow ring-1 ring-sky-300/30')}>
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-base font-medium text-white">{node.title}</div>
                    <div className="mt-1 text-sm text-sky-100/65">{node.description}</div>
                  </div>
                  <div className="text-sm text-sky-100/70">{node.status} · {node.progress}%</div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-500" style={{ width: `${node.progress}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
