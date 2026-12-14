export interface JwtPayload {
  sub?: string
  exp?: number
  [key: string]: unknown
}

/** Decodes the payload of a JWT without verifying its signature. */
export function decodeJwt(token: string): JwtPayload | null {
  const payload = token.split('.')[1]
  if (!payload) return null

  try {
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')
    const binary = window.atob(padded)
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes)) as JwtPayload
  } catch {
    return null
  }
}

export function getEmailFromToken(token: string): string | null {
  return decodeJwt(token)?.sub ?? null
}

export function isTokenExpired(token: string): boolean {
  const exp = decodeJwt(token)?.exp
  return typeof exp === 'number' ? exp * 1000 <= Date.now() : false
}
