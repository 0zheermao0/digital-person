'use client';

import { motion } from 'framer-motion';
import { AgentState } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';

const stateRingMap: Record<AgentState, { speed: number; color: string; dashArray?: string }> = {
  idle: { speed: 25, color: 'stroke-sky-300/40' },
  listening: { speed: 15, color: 'stroke-cyan-200/60' },
  thinking: { speed: 4, color: 'stroke-violet-400/70' },
  speaking: { speed: 10, color: 'stroke-teal-300/60' },
  happy: { speed: 12, color: 'stroke-emerald-300/60' },
  warning: { speed: 6, color: 'stroke-amber-300/60', dashArray: '8 6' },
  error: { speed: 3, color: 'stroke-rose-400/70', dashArray: '6 8' },
};

export function AvatarRings({ state }: { state: AgentState }) {
  const { speed, color, dashArray } = stateRingMap[state];

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Ring 1 - Outer orbital */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: speed, ease: 'linear' }}
        className="absolute h-[340px] w-[340px]"
      >
        <svg viewBox="0 0 340 340" className="h-full w-full">
          <circle
            cx="170" cy="170" r="165"
            fill="none"
            className={cn(color)}
            strokeWidth="1.2"
            strokeDasharray={dashArray ?? '14 8'}
            opacity="0.7"
          />
          {/* Orbital node markers */}
          <circle cx="170" cy="5" r="3" fill="rgba(56,189,248,0.6)" className={cn(state === 'thinking' && 'animate-pulse')} />
          <circle cx="335" cy="170" r="2.5" fill="rgba(125,211,252,0.5)" />
          <circle cx="170" cy="335" r="2.5" fill="rgba(99,102,241,0.4)" />
          <circle cx="5" cy="170" r="2" fill="rgba(56,189,248,0.35)" />
        </svg>
      </motion.div>

      {/* Ring 2 - Middle circuit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: speed * 1.4, ease: 'linear' }}
        className="absolute h-[290px] w-[290px]"
      >
        <svg viewBox="0 0 290 290" className="h-full w-full">
          <circle
            cx="145" cy="145" r="140"
            fill="none"
            className={cn(color)}
            strokeWidth="0.8"
            strokeDasharray="6 12"
            opacity="0.5"
          />
          <circle cx="145" cy="5" r="2" fill="rgba(56,189,248,0.4)" />
          <circle cx="285" cy="145" r="1.5" fill="rgba(186,230,253,0.3)" />
        </svg>
      </motion.div>

      {/* Ring 3 - Inner halo */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: speed * 0.7, ease: 'linear' }}
        className="absolute h-[220px] w-[220px]"
      >
        <svg viewBox="0 0 220 220" className="h-full w-full">
          <circle
            cx="110" cy="110" r="107"
            fill="none"
            className={cn(color)}
            strokeWidth="0.6"
            strokeDasharray="3 16"
            opacity="0.35"
          />
        </svg>
      </motion.div>

      {/* Pulse rings (idle/speaking/happy only) */}
      {(state === 'idle' || state === 'speaking' || state === 'happy') && (
        <>
          <div className="absolute h-96 w-96 animate-pulseRing rounded-full border border-sky-200/15" />
          <div className="absolute h-[28rem] w-[28rem] animate-pulseRing rounded-full border border-cyan-200/10 [animation-delay:900ms]" />
        </>
      )}

      {/* Thinking sparkle overlay */}
      {state === 'thinking' && (
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.96, 1.04, 0.96] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="absolute h-72 w-72 rounded-full border border-indigo-300/20"
        />
      )}
    </div>
  );
}