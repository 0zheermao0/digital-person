import { ChatMessage } from '@/lib/types/chat';
import { cn } from '@/lib/utils/cn';

export function MessageList({ messages, isLoading }: { messages: ChatMessage[]; isLoading: boolean }) {
  return (
    <div className="glass-panel flex h-[420px] flex-col gap-3 overflow-y-auto rounded-[28px] p-4">
      {messages.length === 0 ? (
        <div className="flex h-full items-center justify-center text-center text-sm text-sky-100/60">
          这里将展示你与智能体的对话记录。可点击上方快捷指令快速发起巡检总览、风险预警、调度建议等任务。
        </div>
      ) : (
        messages.map((message, index) => {
          const isUser = message.role === 'user';
          return (
            <div key={`${message.role}-${index}`} className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6',
                  isUser
                    ? 'border border-sky-200/20 bg-sky-400/18 text-sky-50'
                    : 'border border-white/10 bg-white/8 text-slate-100',
                )}
              >
                <div className="mb-1 text-[10px] uppercase tracking-[0.24em] text-sky-100/45">
                  {isUser ? 'USER' : 'AGENT'}
                </div>
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
            </div>
          );
        })
      )}
      {isLoading && (
        <div className="flex justify-start">
          <div className="rounded-3xl border border-sky-200/10 bg-white/8 px-4 py-3 text-sm text-sky-100/70">
            智能体正在处理中...
          </div>
        </div>
      )}
    </div>
  );
}
