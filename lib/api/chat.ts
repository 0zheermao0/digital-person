import { ChatRequestBody, ChatResponseBody } from '@/lib/types/chat';

export async function sendChatMessage(payload: ChatRequestBody): Promise<ChatResponseBody> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return response.json() as Promise<ChatResponseBody>;
}
