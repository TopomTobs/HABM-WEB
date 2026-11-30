import {
  ANTHEM_COOKIE,
  SESSION_COOKIE,
  SESSION_DURATION_SECONDS,
  createSessionToken,
  parseCookies,
  serializeCookie,
  sha256Hex,
  timingSafeEqual,
  verifySessionToken,
} from './auth'
import { renderLoginPage } from './loginPage'

interface Env {
  ASSETS: Fetcher
  /** sha256 hex digest of the access password. Set via `wrangler secret put AUTH_PASSWORD_HASH`. */
  AUTH_PASSWORD_HASH: string
  /** Random signing key for session cookies. Set via `wrangler secret put SESSION_SECRET`. */
  SESSION_SECRET: string
}

const LOGIN_PATH = '/login'
const LOGOUT_PATH = '/logout'
// Naive brute-force slow-down: every failed attempt costs the caller a fixed delay.
const FAILED_LOGIN_DELAY_MS = 1000

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers)
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('X-Frame-Options', 'DENY')
  headers.set('Referrer-Policy', 'no-referrer')
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

async function handleLogin(request: Request, env: Env, secureCookies: boolean): Promise<Response> {
  const form = await request.formData()
  const password = String(form.get('password') ?? '')
  const submittedHash = password ? await sha256Hex(password) : ''

  if (!password || !timingSafeEqual(submittedHash, env.AUTH_PASSWORD_HASH)) {
    await new Promise((resolve) => setTimeout(resolve, FAILED_LOGIN_DELAY_MS))
    return withSecurityHeaders(
      new Response(renderLoginPage('Falsches Passwort, bitte versuchen Sie es erneut'), {
        status: 401,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      })
    )
  }

  const token = await createSessionToken(env.SESSION_SECRET)
  const headers = new Headers({ Location: '/' })
  headers.append(
    'Set-Cookie',
    serializeCookie(SESSION_COOKIE, token, {
      maxAgeSeconds: SESSION_DURATION_SECONDS,
      httpOnly: true,
      secure: secureCookies,
    })
  )
  // Short-lived, JS-readable flag so the SPA knows to play the anthem once, right after login.
  headers.append(
    'Set-Cookie',
    serializeCookie(ANTHEM_COOKIE, '1', { maxAgeSeconds: 10, httpOnly: false, secure: secureCookies })
  )
  return withSecurityHeaders(new Response(null, { status: 302, headers }))
}

function handleLogout(secureCookies: boolean): Response {
  const headers = new Headers({ Location: LOGIN_PATH })
  headers.append(
    'Set-Cookie',
    serializeCookie(SESSION_COOKIE, '', { maxAgeSeconds: 0, httpOnly: true, secure: secureCookies })
  )
  return withSecurityHeaders(new Response(null, { status: 302, headers }))
}

function isMisconfigured(env: Env): boolean {
  return !env.AUTH_PASSWORD_HASH || !env.SESSION_SECRET
}

function misconfiguredResponse(): Response {
  console.error(
    'Worker is missing AUTH_PASSWORD_HASH and/or SESSION_SECRET. Set them with `wrangler secret put <NAME>`.'
  )
  return withSecurityHeaders(
    new Response('Server misconfigured: missing AUTH_PASSWORD_HASH/SESSION_SECRET secrets. See Workers Logs.', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  )
}

export default {
  async fetch(request, env): Promise<Response> {
    if (isMisconfigured(env)) return misconfiguredResponse()

    const url = new URL(request.url)
    const secureCookies = url.protocol === 'https:'
    const cookies = parseCookies(request.headers.get('Cookie'))

    if (url.pathname === LOGIN_PATH && request.method === 'POST') {
      return handleLogin(request, env, secureCookies)
    }

    if (url.pathname === LOGOUT_PATH) {
      return handleLogout(secureCookies)
    }

    const authenticated = await verifySessionToken(cookies[SESSION_COOKIE], env.SESSION_SECRET)

    if (url.pathname === LOGIN_PATH) {
      if (authenticated) return withSecurityHeaders(Response.redirect(url.origin, 302))
      return withSecurityHeaders(
        new Response(renderLoginPage(), { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
      )
    }

    if (!authenticated) {
      return withSecurityHeaders(Response.redirect(`${url.origin}${LOGIN_PATH}`, 302))
    }

    return withSecurityHeaders(await env.ASSETS.fetch(request))
  },
} satisfies ExportedHandler<Env>
