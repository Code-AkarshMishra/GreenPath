import { cookies } from 'next/headers'
import type { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAME, AUTH_TOKEN_EXPIRES_IN_SECONDS } from '@/lib/auth-token'

export const authCookieOptions = {
  httpOnly: true,
  maxAge: AUTH_TOKEN_EXPIRES_IN_SECONDS,
  path: '/',
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
}

export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions)
}

export function clearAuthCookie(response: NextResponse): void {
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    ...authCookieOptions,
    maxAge: 0,
  })
}

export async function readAuthCookie(): Promise<string | undefined> {
  return (await cookies()).get(AUTH_COOKIE_NAME)?.value
}
