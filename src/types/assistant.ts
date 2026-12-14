/**
 * Contracts for the OpenWallet AI assistant.
 */

export type AssistantRole = 'user' | 'assistant'

export interface AssistantHistoryMessage {
  role: AssistantRole
  content: string
}

export interface AssistantMessage extends AssistantHistoryMessage {
  id: string
  createdAt: string
}

export interface AssistantChatRequest {
  message: string
  history: AssistantHistoryMessage[]
}

export interface AssistantChatResponse {
  reply: string
}
