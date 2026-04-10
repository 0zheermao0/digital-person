'use client';

import { motion } from 'framer-motion';
import { AgentState } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';

export function AvatarEffects({ state }: { state: AgentState }) {
  const waveformActive = state === 'speaking';
 const particleTone = state === 'error' ? 'bg-rose-300/60' : state === 'warning' ? 'bg-amber-300/60' : 'bg-sky-200/60';

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(126,197,255,0.18),transparent_20%),radial-gradient(circle_at_50%_58%,rgba(96,165,250,0.16),transparent_28%),radial-gradient(circle_at_50%_82%,rgba(56,189,248,0.10),transparent_22%)]" />
      <div className="absolute left-1/2 top-12 h-40 w-40 -translate-x-1/2 rounded-full border border-sky-200/10 blur-[2px]" />
      <div className="absolute inset-x-12 top-10 h-px bg-gradient-to-r from-transparent via-sky-200/40 to-transparent" />
      <div className="absolute inset-x-16 bottom-14 h-px bg-gradient-to-r from-transparent via-sky-200/20 to-transparent" />

      <div className="absolute left-10 top-16 h-[260px] w-px bg-gradient-to-b from-transparent via-sky-200/25 to-transparent" />
      <div className="absolute right-10 top-16 h-[260px] w-px bg-gradient-to-b from-transparent via-sky-200/25 to-transparent" />
      <div className="absolute left-[72px] top-24 h-16 w-16 rounded-full border border-sky-200/8" />
      <div className="absolute right-[72px] top-28 h-12 w-12 rounded-full border border-sky-200/8" />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
        <motion.span
          key={index}
          className={cn('absolute h-1.5 w-1.5 rounded-full blur-[0.5px]', particleTone)}
          style={{ left: `${14 + index * 9}%`, top: `${18 + (index % 4) * 14}%` }}
          animate={{ y: [0, -8 - (index % 3) * 5, 0], opacity: [0.18, 0.88, 0.18], scale: [0.8, 1.25, 0.8] }}
          transition={{ repeat: Infinity, duration: 2 + index * 0.28, delay: index * 0.12, ease: 'easeInOut' }}
        />
      ))}

      <div className="absolute bottom-[92px] left-1/2 h-10 w-[230px] -translate-x-1/2 rounded-full bg-sky-400/12 blur-xl" />
      <div className="absolute bottom-[86px] left-1/2 h-[3px] w-[188px] -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-200/60 to-transparent" />
      <div className="absolute bottom-[80px] left-1/2 h-[54px] w-[150px] -translate-x-1/2 rounded-[100%] border border-sky-200/8 bg-[radial-gradient(circle_at_50%_20%,rgba(139,229,255,0.08),transparent_55%)]" />

      <div className="absolute bottom-[108px] left-1/2 flex -translate-x-1/2 items-end gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.span
            key={i}
            animate={{ height: waveformActive ? [8, 24 + (i % 2) * 8, 10] : [8, 13, 8], opacity: [0.45,0.9, 0.45] }}
            transition={{ repeat: Infinity, duration: 0.9 + i * 0.08, ease: 'easeInOut' }}
            className={cn('w-1.5 rounded-full', state === 'error' ? 'bg-rose-300/80' : state === 'warning' ? 'bg-amber-300/80' : 'bg-sky-200/80')}
          />
        ))}
      </div>
    </>
  );
}
