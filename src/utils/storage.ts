export const TOKEN_STORAGE_KEY = 'openwallet_token'
export const EMAIL_STORAGE_KEY = 'openwallet_email'

export function getStoredToken(): string | null {
  return window.localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function getStoredEmail(): string | null {
  return window.localStorage.getItem(EMAIL_STORAGE_KEY)
}

export function setAuthStorage(token: string, email: string | null): void {
  window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
  if (email) {
    window.localStorage.setItem(EMAIL_STORAGE_KEY, email)
  } else {
    window.localStorage.removeItem(EMAIL_STORAGE_KEY)
  }
}

export function clearAuthStorage(): void {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY)
  window.localStorage.removeItem(EMAIL_STORAGE_KEY)
}
