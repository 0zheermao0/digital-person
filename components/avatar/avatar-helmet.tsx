'use client';

import { motion } from 'framer-motion';
import { AgentState } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';

export function AvatarHelmet({ state }: { state: AgentState }) {
  const isActive = state !== 'idle' && state !== 'error';
  const isWarning = state === 'warning';
  const isError = state === 'error';
  const isSpeaking = state === 'speaking';

  const visorColor = isError
    ? 'from-rose-300/90 via-red-400/80 to-rose-500/70'
    : isWarning
      ? 'from-amber-200/80 via-orange-300/70 to-amber-500/60'
      : 'from-sky-100/90 via-cyan-300/80 to-sky-500/60';

  const visorGlow = isError
    ? '0 0 24px rgba(248,113,113,0.5)'
    : isWarning
      ? '0 0 22px rgba(251,191,36,0.45)'
      : '0 0 26px rgba(56,189,248,0.45)';

  return (
    <div className="absolute top-[34px] left-1/2 z-20 w-[168px] -translate-x-1/2">
      <div className="relative mx-auto h-[118px] w-[144px] rounded-[42px_42px_34px_34px] border border-white/15 bg-[linear-gradient(180deg,rgba(215,238,255,0.18),rgba(84,140,220,0.08)_22%,rgba(9,25,49,0.88)_80%)] shadow-glass backdrop-blur-md">
        <div className="absolute inset-x-4 top-2 h-7 rounded-full bg-gradient-to-b from-white/25 to-transparent" />
        <div className="absolute left-1/2 top-3 h-[6px] w-12 -translate-x-1/2 rounded-full bg-white/20" />

        <div className="absolute inset-x-4 top-8 h-[18px] rounded-full border border-white/12 bg-black/20 px-2 py-1">
          <motion.div
            animate={{ x: [-90, 90] }}
            transition={{ repeat: Infinity, duration: isActive ? 2.2 : 3.8, ease: 'easeInOut' }}
            className="h-full w-10 rounded-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
        </div>

        <motion.div
          animate={isError ? { x: [-2, 2, -2, 0] } : isSpeaking ? { scaleX: [0.95, 1.02, 0.95] } : {}}
          transition={isError ? { repeat: Infinity, duration: 0.4 } : { repeat: Infinity, duration: 1.3, ease: 'easeInOut' }}
          className="absolute inset-x-5 top-[42px] h-[18px] overflow-hidden rounded-full border border-white/12"
        >
          <div className={cn('absolute inset-0 bg-gradient-to-r', visorColor)} style={{ boxShadow: visorGlow }} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.26),transparent)]" />
          <motion.div
            animate={{ x: [-120, 120] }}
            transition={{ repeat: Infinity, duration: isActive ? 1.9 : 3.6, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
        </motion.div>

        <div className="absolute inset-x-7 top-[74px] flex items-center justify-between">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: isActive ? [0.35, 1, 0.35] : [0.25, 0.5, 0.25] }}
              transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.18, ease: 'easeInOut' }}
              className="h-1.5 w-7 rounded-full bg-sky-200/55"
            />
          ))}
        </div>

        <div className="absolute inset-x-9 bottom-4 h-5 rounded-full bg-gradient-to-r from-transparent via-sky-300/18 to-transparent" />
      </div>
    </div>
  );
}
