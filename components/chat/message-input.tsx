'use client';

import { FormEvent } from 'react';
import { GlassButton } from '@/components/ui/glass-button';

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onSubmit: (event: FormEvent) => void;
  disabled?: boolean;
}

export function MessageInput({ value, onChange, onFocus, onSubmit, disabled }: MessageInputProps) {
  return (
    <form onSubmit={onSubmit} className="glass-panel rounded-[28px] p-4">
      <div className="flex flex-col gap-3">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          rows={4}
          placeholder="输入你想让数字人处理的问题，例如：请总结当前电网巡检任务风险并给出建议。"
          className="glass-input min-h-[110px] w-full resize-none rounded-3xl px-4 py-3 text-sm text-white outline-none placeholder:text-sky-100/35"
          disabled={disabled}
        />
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs text-sky-100/50">输入问题，智能体将实时分析任务状态并返回结果。</div>
          <GlassButton type="submit" disabled={disabled || !value.trim()}>
            发送消息
          </GlassButton>
        </div>
      </div>
    </form>
  );
}
