import axios from 'axios'

/** Extracts a human-readable message from an Axios/backend error. */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (!axios.isAxiosError(error)) return fallback

  if (!error.response) {
    return 'Unable to reach the server. Please check your connection and try again.'
  }

  const data: unknown = error.response.data
  if (typeof data === 'string' && data.trim()) return data

  if (data && typeof data === 'object') {
    const body = data as Record<string, unknown>
    if (typeof body.message === 'string' && body.message.trim()) return body.message
    if (typeof body.error === 'string' && body.error.trim()) return body.error
    if (Array.isArray(body.errors)) {
      const messages = body.errors
        .map((item) =>
          item && typeof item === 'object'
            ? (item as Record<string, unknown>).message
            : item,
        )
        .filter((item): item is string => typeof item === 'string' && item.length > 0)
      if (messages.length > 0) return messages.join(', ')
    }
  }

  return fallback
}

export function getApiErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}
