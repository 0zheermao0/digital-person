import { ChatConfig, ChatMessage } from '@/lib/types/chat';

const CHAT_CONFIG_KEY = 'digital-person:chat-config';
const CHAT_MESSAGES_KEY = 'digital-person:chat-messages';

export const defaultChatConfig: ChatConfig = {
  baseUrl: 'https://api.openai.com/v1',
  apiKey: '',
  model: 'gpt-4o-mini',
  systemPrompt: '你是一个电网机器人数字人助理，回答专业、清晰、简洁。',
  temperature: 0.7,
};

export function loadChatConfig(): ChatConfig {
  if (typeof window === 'undefined') return defaultChatConfig;
  try {
    const raw = window.localStorage.getItem(CHAT_CONFIG_KEY);
    if (!raw) return defaultChatConfig;
    return { ...defaultChatConfig, ...(JSON.parse(raw) as Partial<ChatConfig>) };
  } catch {
    return defaultChatConfig;
  }
}

export function saveChatConfig(config: ChatConfig) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CHAT_CONFIG_KEY, JSON.stringify(config));
}

export function loadMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CHAT_MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMessages(messages: ChatMessage[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CHAT_MESSAGES_KEY, JSON.stringify(messages));
}

export function clearMessages() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(CHAT_MESSAGES_KEY);
}
