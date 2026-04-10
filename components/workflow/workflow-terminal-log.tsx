'use client';

import { useEffect, useRef, useState } from 'react';
import { WorkflowLog } from '@/lib/types/workflow';
import { cn } from '@/lib/utils/cn';

function levelStyles(level: WorkflowLog['level']) {
  switch (level) {
    case 'success':
      return 'text-emerald-300';
    case 'warning':
      return 'text-amber-300';
    case 'error':
      return 'text-rose-300';
    default:
      return 'text-sky-100/78';
  }
}

function levelTag(level: WorkflowLog['level']) {
  switch (level) {
    case 'success':
      return <span className="text-emerald-400/90">OK</span>;
    case 'warning':
      return <span className="text-amber-400/90">WARN</span>;
    case 'error':
      return <span className="text-rose-400/90">ERR</span>;
    default:
      return <span className="text-sky-300/70">INFO</span>;
  }
}

export function WorkflowTerminalLog({ logs, autoScroll = true }: { logs: WorkflowLog[]; autoScroll?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!autoScroll || isPaused || !containerRef.current) return;
    containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [logs, autoScroll, isPaused]);

  return (
    <div className="glass-panel rounded-[28px] p-5 md:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="inline-block h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="inline-block h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="text-sm font-semibold text-white">执行日志</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] transition',
              isPaused
                ? 'border-amber-200/30 bg-amber-400/15 text-amber-200'
                : 'border-white/10 bg-white/5 text-sky-100/55 hover:bg-white/10',
            )}
          >
            {isPaused ? 'paused' : 'live'}
          </button>
          <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-sky-100/45">
            terminal
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="font-mono text-[13px] leading-[1.8] h-[340px] overflow-y-auto rounded-[22px] border border-white/8 bg-[#040d1a]/90 p-4"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(56,189,248,0.2) transparent',
        }}
      >
        {/* Terminal header */}
        <div className="mb-3 text-sky-100/40">
          <span className="text-sky-300/60">$</span> workflow-agent --mode=inspect --follow
        </div>

        {logs.map((log) => (
          <div key={log.id} className="flex gap-3">
            <span className="shrink-0 text-sky-100/30">
              {new Date(log.timestamp).toLocaleTimeString('zh-CN', { hour12: false })}
            </span>
            <span className="shrink-0 w-11 text-right">[{levelTag(log.level)}]</span>
            <span className={cn('flex-1', levelStyles(log.level))}>{log.message}</span>
          </div>
        ))}

        {/* Terminal cursor */}
        <div className="mt-1 flex items-center gap-1.5 text-sky-100/40">
          <span className="text-sky-300/60">$</span>
          <span className="inline-block h-4 w-[2px] animate-blink bg-sky-200/60" />
        </div>
      </div>
    </div>
  );
}