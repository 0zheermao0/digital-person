'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { QuickPromptTemplates } from '@/components/chat/demo-prompt-templates';
import { MessageInput } from '@/components/chat/message-input';
import { MessageList } from '@/components/chat/message-list';
import { DigitalPerson } from '@/components/avatar/digital-person';
import { GlassButton } from '@/components/ui/glass-button';
import { AgentState, ChatMessage } from '@/lib/types/chat';
import { clearMessages, loadMessages, saveMessages } from '@/lib/utils/storage';
import { generateAgentReply, quickPromptTemplates } from '@/lib/utils/demo-chat';

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default function HomePage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [agentState, setAgentState] = useState<AgentState>('idle');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMessages(loadMessages());
  }, []);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const content = input.trim();
    if (!content || isLoading) return;

    const nextMessages = [...messages, { role: 'user', content } as ChatMessage];
    setMessages(nextMessages);
    setInput('');
    setAgentState('thinking');
    setIsLoading(true);

    await wait(900);
    const reply = generateAgentReply(content);
    const assistantMessage: ChatMessage = { role: 'assistant', content: reply.content };
    setMessages([...nextMessages, assistantMessage]);
    setAgentState(reply.state);
    setIsLoading(false);
    window.setTimeout(() => setAgentState('idle'), 2400);
  }

  function handleClear() {
    setMessages([]);
    clearMessages();
    setAgentState('idle');
  }

  function handleSelectTemplate(prompt: string) {
    setInput(prompt);
    setAgentState('listening');
  }

  return (
    <main className="relative min-h-screen px-4 py-6 md:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="glass-panel rounded-[30px] p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-sky-100/55">Grid Work Agent</div>
              <h1 className="mt-2 text-3xl font-semibold text-white glow-text">电网工作智能体</h1>
            </div>
            <div className="flex gap-3">
              <Link href="/workflow">
                <GlassButton>查看工作流</GlassButton>
              </Link>
              <GlassButton onClick={handleClear}>清空会话</GlassButton>
            </div>
          </div>
        </header>

        <DigitalPerson state={agentState} />

        <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <MessageList messages={messages} isLoading={isLoading} />
          <div className="flex flex-col gap-4">
            <MessageInput
              value={input}
              onChange={setInput}
              onFocus={() => setAgentState('listening')}
              onSubmit={handleSubmit}
              disabled={isLoading}
            />
            <QuickPromptTemplates templates={quickPromptTemplates} onSelect={handleSelectTemplate} disabled={isLoading} />
          </div>
        </div>
      </div>
    </main>
  );
}