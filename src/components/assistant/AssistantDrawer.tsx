import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { useMutation } from '@tanstack/react-query'
import { askAssistant } from '../../services/assistantService'
import { getApiErrorMessage } from '../../utils/errors'
import type { AssistantMessage } from '../../types/assistant'
import './assistant.css'

interface AssistantDrawerProps {
  open: boolean
  onClose: () => void
}

const WELCOME_MESSAGE: AssistantMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm your OpenWallet assistant. Ask me about your balances, transactions, or how to move money.",
  createdAt: new Date().toISOString(),
}

const SUGGESTIONS = [
  'What can you help me with?',
  'How do I add money to a wallet?',
  'How do I transfer between wallets?',
] as const

function createMessage(
  role: AssistantMessage['role'],
  content: string,
): AssistantMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
  }
}

export function AssistantDrawer({ open, onClose }: AssistantDrawerProps) {
  const titleId = useId()
  const inputId = useId()
  const [messages, setMessages] = useState<AssistantMessage[]>([WELCOME_MESSAGE])
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const mutation = useMutation({
    mutationFn: (payload: { message: string; history: AssistantMessage[] }) =>
      askAssistant(
        payload.message,
        payload.history.map(({ role, content }) => ({ role, content })),
      ),
    onSuccess: (reply) => {
      setMessages((current) => [...current, createMessage('assistant', reply)])
    },
    onError: (err) => {
      setError(
        getApiErrorMessage(
          err,
          'The assistant is unavailable right now. Please try again.',
        ),
      )
    },
  })

  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages, mutation.isPending, error, open])

  function sendMessage(raw: string) {
    const message = raw.trim()
    if (!message || mutation.isPending) return

    setError(null)
    setMessages((current) => [...current, createMessage('user', message)])
    setDraft('')
    mutation.mutate({ message, history: messages })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage(draft)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage(draft)
    }
  }

  function handleClear() {
    setMessages([WELCOME_MESSAGE])
    setError(null)
    setDraft('')
    mutation.reset()
    inputRef.current?.focus()
  }

  if (!open) return null

  return (
    <div className="assistant-drawer-root">
      <div
        className="assistant-drawer-backdrop"
        onMouseDown={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="assistant-drawer"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#e4e8e7] px-5 py-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16856B] text-base text-white"
              aria-hidden="true"
            >
              ✦
            </span>
            <div>
              <h2
                id={titleId}
                className="text-base font-semibold tracking-[-0.01em] text-[#172B4D]"
              >
                Ask Assistant
              </h2>
              <p className="text-xs text-[#71807d]">OpenWallet help, anytime</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-md px-2 py-1 text-xs font-medium text-[#60706e] transition hover:bg-[#f1f4f3] hover:text-[#172B4D]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md text-lg text-[#82908e] transition hover:bg-[#f1f4f3] hover:text-[#172B4D]"
              aria-label="Close assistant"
            >
              ×
            </button>
          </div>
        </div>

        <div
          ref={listRef}
          className="assistant-drawer__messages"
          aria-live="polite"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`assistant-message assistant-message--${message.role}`}
            >
              <span className="assistant-message__role">
                {message.role === 'user' ? 'You' : 'Assistant'}
              </span>
              <p className="assistant-message__bubble">{message.content}</p>
            </div>
          ))}

          {mutation.isPending ? (
            <div className="assistant-message assistant-message--assistant">
              <span className="assistant-message__role">Assistant</span>
              <span
                className="assistant-typing rounded-xl border border-[#dce5e3] bg-[#f5f8f7]"
                aria-label="Assistant is typing"
              >
                <span />
                <span />
                <span />
              </span>
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="rounded-md border border-[#f3c7c1] bg-[#fdf1ef] px-3.5 py-2.5 text-sm text-[#9f2d20]"
            >
              {error}
            </div>
          ) : null}
        </div>

        {messages.length === 1 && !mutation.isPending ? (
          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="rounded-full border border-[#dce5e3] px-3 py-1.5 text-xs font-medium text-[#31524e] transition hover:border-[#16856B] hover:bg-[#eef8f4] hover:text-[#146c57]"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="border-t border-[#e4e8e7] p-4"
        >
          <label htmlFor={inputId} className="sr-only">
            Message the assistant
          </label>
          <div className="flex items-end gap-2">
            <textarea
              id={inputId}
              ref={inputRef}
              rows={1}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your money…"
              className="max-h-32 min-h-[44px] flex-1 resize-none rounded-md border border-[#dce5e3] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] outline-none transition placeholder:text-[#9aa4a1] focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20"
            />
            <button
              type="submit"
              disabled={!draft.trim() || mutation.isPending}
              className="flex h-11 shrink-0 items-center justify-center rounded-md bg-[#16856B] px-4 text-sm font-medium text-white transition hover:bg-[#0f6d57] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[#899694]">
            Press Enter to send · Shift + Enter for a new line
          </p>
        </form>
      </aside>
    </div>
  )
}
