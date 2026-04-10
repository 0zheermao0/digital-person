'use client';

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { AgentState } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';
import { AvatarCore } from '@/components/avatar/avatar-core';
import { AvatarRings } from '@/components/avatar/avatar-rings';
import { AvatarHelmet } from '@/components/avatar/avatar-helmet';
import { AvatarEffects } from '@/components/avatar/avatar-effects';
import { useCallback, useEffect, useRef, useState } from 'react';

const stateMap: Record<AgentState, { ring: string; label: string; badge: string }> = {
  idle: { ring: 'from-sky-300/70 to-cyan-500/40', label: '待机中', badge: 'SYSTEM READY' },
  listening: { ring: 'from-cyan-200/80 to-sky-500/60', label: '监听输入', badge: 'INPUT LISTENING' },
  thinking: { ring: 'from-blue-200/80 to-indigo-500/70', label: '分析处理中', badge: 'TASK REASONING' },
  speaking: { ring: 'from-sky-200/80 to-teal-400/70', label: '结果输出中', badge: 'VOICE RESPONSE' },
  happy: { ring: 'from-cyan-100/90 to-emerald-400/60', label: '处理完成', badge: 'POSITIVE RESULT' },
  warning: { ring: 'from-amber-200/90 to-orange-500/70', label: '风险提示', badge: 'RISK NOTICE' },
  error: { ring: 'from-rose-200/90 to-red-500/70', label: '异常状态', badge: 'ERROR STATE' },
};

type InteractionState = 'none' | 'poke' | 'double-poke' | 'drag' | 'hover' | 'idle-action';

const interactionStateConfig: Record<InteractionState, { animation: Record<string, unknown>; duration: number }> = {
  none: { animation: {}, duration: 0 },
  poke: { animation: { scale: [1, 0.92, 1.04, 1], rotate: [0, -3, 2, 0] }, duration: 550 },
  'double-poke': { animation: { scale: [1, 0.88, 1.08, 0.96, 1.02, 1], rotate: [0, -6, 5, -3, 2, 0], y: [0, -18, 0] }, duration: 800 },
  drag: { animation: {}, duration: 0 },
  hover: { animation: {}, duration: 0 },
  'idle-action': { animation: { y: [0, -12, 6, -8, 0], rotate: [0, -1.5, 1.2, -0.8, 0] }, duration: 3200 },
};

export function DigitalPerson({ state }: { state: AgentState }) {
  const palette = stateMap[state];
  const isThinking = state === 'thinking';
  const isError = state === 'error';

  const containerRef = useRef<HTMLDivElement>(null);
  const [interactionState, setInteractionState] = useState<InteractionState>('none');
  const [interactionHint, setInteractionHint] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const lastClickTimeRef = useRef<number>(0);
 const idleTimeoutRef = useRef<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  const dragRotateX = useTransform(springY, [-80, 0, 80], [14, 0, -14]);
  const dragRotateY = useTransform(springX, [-80, 0, 80], [-14, 0, 14]);

  const hoverRotateX = useTransform(hoverY, [-120, 0, 120], [8, 0, -8]);
  const hoverRotateY = useTransform(hoverX, [-120, 0, 120], [-8, 0, 8]);

  const triggerInteraction = useCallback((type: InteractionState, hint: string) => {
    if (interactionState === 'drag') return;
    setInteractionState(type);
    setInteractionHint(hint);
    const duration = interactionStateConfig[type].duration;
    if (duration > 0) {
      window.setTimeout(() => {
        setInteractionState('none');
        setInteractionHint(null);
      }, duration);
    }
  }, [interactionState]);

  const resetIdleTimer = useCallback(() => {
    if (idleTimeoutRef.current) {
      window.clearTimeout(idleTimeoutRef.current);
    }
    idleTimeoutRef.current = window.setTimeout(() => {
      if (interactionState === 'none' && !isDragging && !isHovering) {
        triggerInteraction('idle-action', '巡视中');
      }
    }, 6800);
  }, [interactionState, isDragging, isHovering, triggerInteraction]);

  const handleClick = useCallback(() => {
    const now = Date.now();
    const delta = now - lastClickTimeRef.current;
    lastClickTimeRef.current = now;

    if (delta < 320) {
      triggerInteraction('double-poke', '双击互动');
    } else {
      triggerInteraction('poke', '点击互动');
    }
    resetIdleTimer();
  }, [triggerInteraction, resetIdleTimer]);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    setInteractionState('drag');
    setInteractionHint('拖动中');
    if (idleTimeoutRef.current) window.clearTimeout(idleTimeoutRef.current);
  }, []);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    setInteractionState('none');
    setInteractionHint(null);
    x.set(0);
    y.set(0);
    resetIdleTimer();
  }, [x, y, resetIdleTimer]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const offsetX = event.clientX - rect.left - centerX;
      const offsetY = event.clientY - rect.top - centerY;

      if (isDragging) {
        const clampedX = Math.max(-80, Math.min(80, offsetX));
        const clampedY = Math.max(-80, Math.min(80, offsetY));
        x.set(clampedX);
        y.set(clampedY);
      } else if (isHovering) {
        const normalizedX = Math.max(-120, Math.min(120, offsetX));
        const normalizedY = Math.max(-120, Math.min(120, offsetY));
        hoverX.set(normalizedX);
        hoverY.set(normalizedY);
      }
    },
    [isDragging, isHovering, x, y, hoverX, hoverY],
  );

  const handlePointerEnter = useCallback(() => {
    setIsHovering(true);
    setInteractionHint('悬停凝视');
    resetIdleTimer();
  }, [resetIdleTimer]);

  const handlePointerLeave = useCallback(() => {
    setIsHovering(false);
    hoverX.set(0);
    hoverY.set(0);
    if (!isDragging) {
      setInteractionHint(null);
    }
    resetIdleTimer();
  }, [isDragging, hoverX, hoverY, resetIdleTimer]);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimeoutRef.current) window.clearTimeout(idleTimeoutRef.current);
    };
  }, [resetIdleTimer]);

  useEffect(() => {
    if (interactionState === 'poke' || interactionState === 'double-poke' || interactionState === 'idle-action') {
      x.set(0);
      y.set(0);
      hoverX.set(0);
      hoverY.set(0);
    }
  }, [interactionState, x, y, hoverX, hoverY]);

  const currentRotateX = isDragging ? dragRotateX : isHovering ? hoverRotateX : 0;
  const currentRotateY = isDragging ? dragRotateY : isHovering ? hoverRotateY : 0;

  const animationProps = interactionStateConfig[interactionState].animation;

  return (
    <div
      ref={containerRef}
      onPointerDown={handleClick}
      onPointerMove={handlePointerMove}
      onPointerUp={isDragging ? handleDragEnd : undefined}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      className="relative flex h-[560px] w-full cursor-grab items-center justify-center overflow-hidden rounded-[40px] glass-panel glass-panel-strong active:cursor-grabbing select-none"
      style={{ touchAction: 'none' }}
    >
      <AvatarEffects state={state} />
      <AvatarRings state={state} />

      <div className={cn('absolute h-80 w-80 rounded-full bg-gradient-to-br opacity-70 blur-3xl', palette.ring)} />

      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        style={{ x: springX, y: springY }}
        className="relative z-10 flex h-[410px] w-[300px] items-center justify-center"
      >
        <motion.div
          animate={
            interactionState === 'poke'
              ? { scale: [1, 0.92, 1.04, 1], rotate: [0, -3, 2, 0] }
              : interactionState === 'double-poke'
                ? { scale: [1, 0.88, 1.08, 0.96, 1.02, 1], rotate: [0, -6, 5, -3, 2, 0], y: [0, -18, 0] }
                : interactionState === 'idle-action'
                  ? { y: [0, -12, 6, -8, 0], rotate: [0, -1.5, 1.2, -0.8, 0] }
                  : isError
                    ? { x: [-2, 2, -2, 0] }
                    : { y: [0, -10, 0], scale: [1, 1.012, 1] }
          }
          transition={
            interactionState === 'poke' || interactionState === 'double-poke' || interactionState === 'idle-action'
              ? { duration: interactionStateConfig[interactionState].duration / 1000, ease: 'easeOut' }
              : { repeat: Infinity, duration: isThinking ? 1.6 : 5.4, ease: 'easeInOut' }
          }
          style={{ rotateX: currentRotateX, rotateY: currentRotateY, transformPerspective: 800 }}
          className="relative flex h-full w-full items-center justify-center"
        >
          <div className="absolute bottom-[42px] h-[220px] w-[176px] rounded-[56px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,33,64,0.94),rgba(8,20,40,0.82))] shadow-glass" />
          <div className="absolute bottom-[76px] h-[108px] w-[228px] rounded-[42px] border border-white/8 bg-gradient-to-b from-white/10 to-sky-500/5" />
          <div className="absolute bottom-[62px] left-[28px] h-[92px] w-[28px] rounded-full border border-white/8 bg-[linear-gradient(180deg,rgba(17,32,58,0.82),rgba(8,18,34,0.78))]" />
          <div className="absolute bottom-[62px] right-[28px] h-[92px] w-[28px] rounded-full border border-white/8 bg-[linear-gradient(180deg,rgba(17,32,58,0.82),rgba(8,18,34,0.78))]" />
          <div className="absolute bottom-[28px] left-[78px] h-[70px] w-[24px] rounded-full border border-white/8 bg-[linear-gradient(180deg,rgba(17,32,58,0.8),rgba(8,18,34,0.78))]" />
          <div className="absolute bottom-[28px] right-[78px] h-[70px] w-[24px] rounded-full border border-white/8 bg-[linear-gradient(180deg,rgba(17,32,58,0.8),rgba(8,18,34,0.78))]" />
          <div className="absolute bottom-[12px] left-[62px] h-5 w-14 rounded-full bg-sky-300/12 blur-md" />
          <div className="absolute bottom-[12px] right-[62px] h-5 w-14 rounded-full bg-sky-300/12 blur-md" />

          <AvatarHelmet state={state} />
          <div className="absolute top-[138px] left-1/2 z-10 h-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-sky-200/50 to-transparent" />
          <AvatarCore state={state} />

          <div className="absolute bottom-[128px] w-[146px] rounded-[24px] border border-white/10 bg-black/18 px-3 py-3 backdrop-blur-md shadow-glass">
            <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-sky-100/45">
              <span>telemetry</span>
              <span>{state}</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  animate={{ width: state === 'thinking' ? ['34%', '82%', '62%'] : state === 'error' ? ['92%', '70%', '88%'] : ['52%', '66%', '60%'] }}
                  transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
                  className={cn(
                    'h-full rounded-full bg-gradient-to-r',
                    state === 'error'
                      ? 'from-rose-300 to-red-500'
                      : state === 'warning'
                        ? 'from-amber-300 to-orange-500'
                        : 'from-cyan-300 to-sky-500',
                  )}
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.18, ease: 'easeInOut' }}
                    className="h-1.5 rounded-full bg-sky-200/55"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {interactionHint && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-full border border-white/15 bg-black/25 px-4 py-1 text-[11px] uppercase tracking-[0.28em] text-sky-100/90 backdrop-blur-md"
          >
            {interactionHint}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-center pointer-events-none">
        <div className="rounded-full border border-white/10 bg-black/25 px-4 py-1 text-[11px] uppercase tracking-[0.3em] text-sky-100/90">
          {palette.badge}
        </div>
        <div className="text-sm text-sky-100/82">{palette.label}</div>
      </div>
    </div>
  );
}
