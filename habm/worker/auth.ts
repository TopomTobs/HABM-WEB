export const SESSION_COOKIE = 'session'
export const ANTHEM_COOKIE = 'play_anthem'
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30 // 30 days

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return bytes
}

export async function sha256Hex(message: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(message))
  return toHex(digest)
}

/** Constant-time string comparison, used for the plain password-hash check. */
export function timingSafeEqual(a: string, b: string | undefined): boolean {
  if (typeof b !== 'string' || a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return mismatch === 0
}

async function importSigningKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
    'verify',
  ])
}

/** Stateless session token: "<expiry-timestamp>.<hmac-signature>". No storage needed. */
export async function createSessionToken(secret: string): Promise<string> {
  const key = await importSigningKey(secret)
  const expiresAt = String(Date.now() + SESSION_DURATION_SECONDS * 1000)
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(expiresAt))
  return `${expiresAt}.${toHex(signature)}`
}

export async function verifySessionToken(token: string | undefined, secret: string): Promise<boolean> {
  if (!token) return false
  const [expiresAt, signatureHex] = token.split('.')
  if (!expiresAt || !signatureHex) return false
  if (!Number.isFinite(Number(expiresAt)) || Date.now() > Number(expiresAt)) return false

  const key = await importSigningKey(secret)
  try {
    return await crypto.subtle.verify('HMAC', key, fromHex(signatureHex), new TextEncoder().encode(expiresAt))
  } catch {
    return false
  }
}

export function parseCookies(header: string | null): Record<string, string> {
  const cookies: Record<string, string> = {}
  if (!header) return cookies
  for (const part of header.split(';')) {
    const separator = part.indexOf('=')
    if (separator === -1) continue
    const name = part.slice(0, separator).trim()
    const value = part.slice(separator + 1).trim()
    if (name) cookies[name] = decodeURIComponent(value)
  }
  return cookies
}

export function serializeCookie(
  name: string,
  value: string,
  opts: { maxAgeSeconds: number; httpOnly: boolean; secure: boolean }
): string {
  const parts = [`${name}=${encodeURIComponent(value)}`, 'Path=/', `Max-Age=${opts.maxAgeSeconds}`, 'SameSite=Strict']
  if (opts.httpOnly) parts.push('HttpOnly')
  if (opts.secure) parts.push('Secure')
  return parts.join('; ')
}
