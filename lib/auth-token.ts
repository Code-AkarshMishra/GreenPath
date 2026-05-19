import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken'

export const AUTH_COOKIE_NAME = 'green_path_session'
export const AUTH_TOKEN_ISSUER = 'the-green-path'
export const AUTH_TOKEN_AUDIENCE = 'the-green-path-app'
export const AUTH_TOKEN_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 7

export interface AuthTokenPayload {
  userId: string
  email: string
  role: 'user' | 'admin' | 'enterprise'
}

interface GreenPathJwtPayload extends JwtPayload, AuthTokenPayload {}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is required for authentication.')
  }

  if (process.env.NODE_ENV === 'production' && secret.includes('change_me')) {
    throw new Error('JWT_SECRET must be changed before running in production.')
  }

  return secret
}

export function signAuthToken(payload: AuthTokenPayload): string {
  const options: SignOptions = {
    algorithm: 'HS256',
    audience: AUTH_TOKEN_AUDIENCE,
    expiresIn: AUTH_TOKEN_EXPIRES_IN_SECONDS,
    issuer: AUTH_TOKEN_ISSUER,
    subject: payload.userId,
  }

  return jwt.sign(payload, getJwtSecret(), options)
}

export function verifyAuthToken(token?: string | null): AuthTokenPayload | null {
  if (!token) {
    return null
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret(), {
      algorithms: ['HS256'],
      audience: AUTH_TOKEN_AUDIENCE,
      issuer: AUTH_TOKEN_ISSUER,
    })

    if (typeof decoded === 'string') {
      return null
    }

    const payload = decoded as GreenPathJwtPayload

    if (!payload.userId || !payload.email || !payload.role) {
      return null
    }

    return {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    }
  } catch {
    return null
  }
}
