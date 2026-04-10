'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WorkflowHorizontalFlow } from '@/components/workflow/workflow-horizontal-flow';
import { WorkflowSummary } from '@/components/workflow/workflow-summary';
import { WorkflowTerminalLog } from '@/components/workflow/workflow-terminal-log';
import { GlassButton } from '@/components/ui/glass-button';
import { WorkflowData } from '@/lib/types/workflow';
import { createWorkflowDemoSnapshots } from '@/lib/utils/demo-workflow';
import { cn } from '@/lib/utils/cn';

const snapshots = createWorkflowDemoSnapshots('wf-001');
const SNAP_INTERVAL = 2200;

export default function WorkflowPage() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);
  const [currentWorkflow, setCurrentWorkflow] = useState<WorkflowData>(snapshots[0]);

  const advance = useCallback(() => {
    setStep((prev) => {
      const next = prev + 1;
      if (next >= snapshots.length) {
 setPlaying(false);
        return prev;
      }
      setCurrentWorkflow(snapshots[next]);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
    setStep(0);
    setCurrentWorkflow(snapshots[0]);
  }, []);

  const togglePlay = useCallback(() => {
    if (playing) {
      setPlaying(false);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

 if (step >= snapshots.length - 1) {
      reset();
      window.setTimeout(() => setPlaying(true), 80);
      return;
    }

    setPlaying(true);
  }, [playing, step, reset]);

  useEffect(() => {
    if (!playing) return;
    if (step >= snapshots.length - 1) {
      setPlaying(false);
      return;
    }
 timerRef.current = window.setTimeout(advance, SNAP_INTERVAL);
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, step, advance]);

  const isCompleted = currentWorkflow.status === 'completed';
  const isPlaying = playing;

  return (
    <main className="min-h-screen px-4 py-6 md:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="glass-panel rounded-[30px] p-5 md:p-6">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs uppercase tracking-[0.35em] text-sky-100/55">Workflow Center</div>
              <h1 className="mt-2 text-3xl font-semibold text-white glow-text">工作流监控</h1>
              <p className="mt-2 text-sm text-sky-100/65">支持查看任务从启动到完成的阶段变化、节点状态与执行日志。</p>
            </div>

            <div className="flex flex-col gap-4 xl:min-w-[430px] xl:items-end">
              <div className="flex flex-wrap items-center gap-3 xl:justify-end">
                <GlassButton onClick={togglePlay} className={cn(isPlaying && 'border-amber-200/30 bg-amber-400/15 text-amber-100')}>
                  {isPlaying ? '⏸ 暂停' : isCompleted ? '↻ 重新开始' : '▶ 开始执行'}
                </GlassButton>
                <GlassButton onClick={reset}>↺ 重置流程</GlassButton>
                <Link href="/">
                  <GlassButton>返回首页</GlassButton>
                </Link>
              </div>

              <div className="flex w-full flex-wrap items-center gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 xl:justify-end">
                <div className="flex items-center gap-2">
                  {snapshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setPlaying(false);
                        setStep(index);
                        setCurrentWorkflow(snapshots[index]);
                      }}
                      className={cn(
                        'h-2.5 rounded-full transition-all',
                        index === step
                          ? 'w-8 bg-sky-300 shadow-glow'
                          : index <= step
                            ? 'w-2.5 bg-sky-300/60'
                            : 'w-2.5 bg-white/15 hover:bg-white/25',
                      )}
                      title={`阶段 ${index + 1}`}
                    />
                  ))}
                </div>
                <div className="rounded-full border border-white/10 bg-black/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-sky-100/60">
                  {step + 1} / {snapshots.length}
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-6">
          <WorkflowSummary workflow={currentWorkflow} />
          <WorkflowHorizontalFlow workflow={currentWorkflow} />
          <WorkflowTerminalLog logs={currentWorkflow.logs} autoScroll />
        </div>
      </div>
    </main>
  );
}
