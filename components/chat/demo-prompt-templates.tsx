'use client';

import { GlassButton } from '@/components/ui/glass-button';
import { QuickPromptTemplate } from '@/lib/utils/demo-chat';

export function QuickPromptTemplates({
  templates,
  onSelect,
  disabled,
}: {
  templates: QuickPromptTemplate[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {templates.map((template) => (
        <button
          key={template.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(template.prompt)}
          className="group rounded-full border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-sky-100/78 transition hover:border-sky-200/25 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-50"
          title={template.prompt}
        >
          <div className="flex items-center gap-2">
            <span className="font-medium text-white">{template.title}</span>
            <span className="text-sky-100/45">·</span>
            <span className="text-sky-100/55">{template.preview}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
