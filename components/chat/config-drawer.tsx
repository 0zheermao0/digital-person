'use client';

import { ChatConfig } from '@/lib/types/chat';

interface ConfigDrawerProps {
  config: ChatConfig;
  onChange: (config: ChatConfig) => void;
}

export function ConfigDrawer({ config, onChange }: ConfigDrawerProps) {
  function update<K extends keyof ChatConfig>(key: K, value: ChatConfig[K]) {
    onChange({ ...config, [key]: value });
  }

  return (
    <div className="glass-panel rounded-[28px] p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">接口配置</div>
          <div className="text-xs text-sky-100/55">支持在 UI 中修改 OpenAI 兼容 API 参数</div>
        </div>
      </div>
      <div className="grid gap-3">
        <label className="grid gap-1 text-sm text-sky-50/90">
          <span className="text-xs text-sky-100/55">Base URL</span>
          <input className="glass-input rounded-2xl px-3 py-2 outline-none" value={config.baseUrl} onChange={(e) => update('baseUrl', e.target.value)} />
        </label>
        <label className="grid gap-1 text-sm text-sky-50/90">
          <span className="text-xs text-sky-100/55">Model</span>
          <input className="glass-input rounded-2xl px-3 py-2 outline-none" value={config.model} onChange={(e) => update('model', e.target.value)} />
        </label>
        <label className="grid gap-1 text-sm text-sky-50/90">
          <span className="text-xs text-sky-100/55">API Key</span>
          <input type="password" className="glass-input rounded-2xl px-3 py-2 outline-none" value={config.apiKey} onChange={(e) => update('apiKey', e.target.value)} placeholder="sk-..." />
        </label>
        <label className="grid gap-1 text-sm text-sky-50/90">
          <span className="text-xs text-sky-100/55">System Prompt</span>
          <textarea className="glass-input min-h-[90px] rounded-2xl px-3 py-2 outline-none" value={config.systemPrompt} onChange={(e) => update('systemPrompt', e.target.value)} />
        </label>
        <label className="grid gap-1 text-sm text-sky-50/90">
          <span className="text-xs text-sky-100/55">Temperature</span>
          <input type="number" min={0} max={2} step={0.1} className="glass-input rounded-2xl px-3 py-2 outline-none" value={config.temperature} onChange={(e) => update('temperature', Number(e.target.value))} />
        </label>
        <div className="text-xs text-amber-200/80">提示：API Key 当前仅保存在本地浏览器，适合本地调试或内网演示。</div>
      </div>
    </div>
  );
}
