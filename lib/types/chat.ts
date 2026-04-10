export type MessageRole = 'system' | 'user' | 'assistant';

export type AgentState =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'happy'
  | 'warning'
  | 'error';

export interface ChatMessage {
  role: MessageRole;
  content: string;
}

export interface ChatConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
  systemPrompt: string;
  temperature: number;
}

export interface ChatRequestBody extends ChatConfig {
  messages: ChatMessage[];
}

export interface ChatResponseBody {
  ok: boolean;
  message?: ChatMessage;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  raw?: unknown;
  error?: {
    code: string;
    message: string;
  };
}
