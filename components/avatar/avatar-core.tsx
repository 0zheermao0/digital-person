'use client';

import { motion } from 'framer-motion';
import { AgentState } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';

const stateCoreMap: Record<AgentState, { gradient: string; glow: string; pulse: number; accent: string }> = {
  idle: { gradient: 'from-sky-200 via-blue-300 to-cyan-500', glow: '0 0 60px rgba(56,189,248,0.35)', pulse: 4.2, accent: 'from-cyan-100/70 to-transparent' },
  listening: { gradient: 'from-cyan-100 via-sky-300 to-blue-400', glow: '0 070px rgba(125,211,252,0.45)', pulse: 2.8, accent: 'from-white/80 to-transparent' },
 thinking: { gradient: 'from-indigo-200 via-blue-500 to-violet-500', glow: '0 0 85px rgba(99,102,241,0.5)', pulse: 1.3, accent: 'from-indigo-100/70 to-transparent' },
  speaking: { gradient: 'from-white via-sky-200 to-cyan-400', glow: '0 068px rgba(34,211,238,0.45)', pulse: 2.2, accent: 'from-white/90 to-transparent' },
  happy: { gradient: 'from-emerald-100 via-teal-300 to-cyan-400', glow: '0 0 74px rgba(52,211,153,0.45)', pulse: 2, accent: 'from-emerald-100/70 to-transparent' },
  warning: { gradient: 'from-amber-100 via-orange-300 to-yellow-400', glow: '0 070px rgba(251,191,36,0.45)', pulse: 1.8, accent: 'from-amber-50/70 to-transparent' },
  error: { gradient: 'from-rose-200 via-red-400 to-rose-500', glow: '0 0 72px rgba(248,113,113,0.48)', pulse: 1.5, accent: 'from-rose-100/70 to-transparent' },
};

export function AvatarCore({ state }: { state: AgentState }) {
  const { gradient, glow, pulse, accent } = stateCoreMap[state];

  return (
    <div className="relative z-10 flex items-center justify-center" style={{ width: 220, height: 220 }}>
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ repeat: Infinity, duration: pulse, ease: 'easeInOut' }}
        className={cn('absolute h-44 w-44 rounded-full bg-gradient-to-br blur-3xl', gradient)}
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: state === 'thinking' ? 6 : 16, ease: 'linear' }}
        className="absolute h-[190px] w-[190px]"
        style={{ filter: 'drop-shadow(0 010px rgba(56,189,248,0.24))' }}
      >
        <svg viewBox="0 0 220 220" className="h-full w-full">
          <circle cx="110" cy="110" r="102" fill="none" stroke="rgba(148,211,255,0.18)" strokeWidth="1.2" strokeDasharray="10 10" />
          <circle cx="110" cy="110" r="86" fill="none" stroke="rgba(148,211,255,0.12)" strokeWidth="0.8" strokeDasharray="5 12" />
          <path d="M110 18 L188 62 L188 158 L110 202 L32 158 L32 62 Z" fill="rgba(89,168,255,0.06)" stroke="rgba(186,230,253,0.18)" strokeWidth="1" />
        </svg>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0], scale: [0.97, 1.03, 0.97] }}
        transition={{ repeat: Infinity, duration: pulse * 0.9, ease: 'easeInOut' }}
        className={cn('relative h-[132px] w-[132px] rounded-[36px] bg-gradient-to-br shadow-core', gradient)}
        style={{ boxShadow: glow }}
      >
        <div className={cn('absolute inset-2 rounded-[30px] bg-gradient-to-b', accent)} />
        <div className="absolute inset-3 rounded-[28px] border border-white/12 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.24),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(2,12,28,0.08))]" />
        <div className="absolute left-1/2 top-3 h-5 w-16 -translate-x-1/2 rounded-full bg-white/14 blur-sm" />

        <motion.div
          animate={{ rotate: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: state === 'thinking' ? 3.5 : 8, ease: 'linear' }}
          className="absolute inset-[22px] rounded-[22px] border border-white/14"
        />

        <motion.div
          animate={{ y: [-40, 40] }}
          transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          className="absolute inset-x-4 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />

        <motion.div
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.06, 0.9] }}
 transition={{ repeat: Infinity, duration: pulse * 0.8, ease: 'easeInOut' }}
          className="absolute inset-[38px] rounded-[18px] bg-gradient-to-br from-white/80 via-sky-100/70 to-cyan-300/80"
        />
      </motion.div>
    </div>
  );
}
