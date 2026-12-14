import { api } from './api'
import type {
  AssistantChatRequest,
  AssistantChatResponse,
  AssistantHistoryMessage,
} from '../types/assistant'

/**
 * Extracts an assistant reply from the backend response. The API currently
 * returns `{ reply }`, but older/alternative shapes are tolerated so the
 * drawer keeps working if the contract shifts.
 */
function readReply(data: unknown): string {
  if (typeof data === 'string' && data.trim()) return data

  if (data && typeof data === 'object') {
    const body = data as Record<string, unknown>
    for (const key of ['reply', 'message', 'answer', 'content'] as const) {
      const value = body[key]
      if (typeof value === 'string' && value.trim()) return value
    }
  }

  throw new Error('The assistant returned an empty response.')
}

export async function askAssistant(
  message: string,
  history: AssistantHistoryMessage[] = [],
): Promise<string> {
  const payload: AssistantChatRequest = { message, history }
  const { data } = await api.post<AssistantChatResponse>(
    '/assistant/chat',
    payload,
  )
  return readReply(data)
}
