import bcrypt from 'bcrypt'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import { readAuthCookie } from '@/lib/auth-cookies'
import {
  signAuthToken,
  verifyAuthToken,
  type AuthTokenPayload,
} from '@/lib/auth-token'
import type { LoginInput, RegisterInput } from '@/lib/auth-validation'
import {
  createUser,
  findUserById,
  findUserRecordByEmail,
  toUserDTO,
  type UserRole,
} from '@/lib/users'
import type { User } from '@/types'

export { AUTH_COOKIE_NAME, signAuthToken, verifyAuthToken } from '@/lib/auth-token'
export { clearAuthCookie, readAuthCookie, setAuthCookie } from '@/lib/auth-cookies'
export { validateLoginInput, validateRegisterInput } from '@/lib/auth-validation'

export type AuthenticatedUser = User

export class AuthError extends Error {
  constructor(
    message: string,
    public readonly status = 400
  ) {
    super(message)
    this.name = 'AuthError'
  }
}

function toTokenPayload(user: AuthenticatedUser): AuthTokenPayload {
  return {
    userId: user.id,
    email: user.email,
    role: user.role as UserRole,
  }
}

export async function registerUser(input: RegisterInput): Promise<{
  token: string
  user: AuthenticatedUser
}> {
  const existingUser = await findUserRecordByEmail(input.email)

  if (existingUser) {
    throw new AuthError('An account with this email already exists.', 409)
  }

  const passwordHash = await bcrypt.hash(input.password, 12)

  try {
    const createdUser = await createUser({
      email: input.email,
      name: input.name,
      passwordHash,
    })
    const user = toUserDTO(createdUser)
    return { token: signAuthToken(toTokenPayload(user)), user }
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
      throw new AuthError('An account with this email already exists.', 409)
    }

    throw error
  }
}

export async function loginUser(input: LoginInput): Promise<{
  token: string
  user: AuthenticatedUser
}> {
  const userRecord = await findUserRecordByEmail(input.email)

  if (!userRecord) {
    throw new AuthError('Invalid email or password.', 401)
  }

  const isValidPassword = await bcrypt.compare(input.password, userRecord.password_hash)

  if (!isValidPassword) {
    throw new AuthError('Invalid email or password.', 401)
  }

  const user = toUserDTO(userRecord)
  return { token: signAuthToken(toTokenPayload(user)), user }
}

export async function getSession(): Promise<{
  token: AuthTokenPayload
  user: AuthenticatedUser | null
} | null> {
  const cookie = await readAuthCookie()
  const token = verifyAuthToken(cookie)

  if (!token) {
    return null
  }

  const user = await findUserById(token.userId)
  return { token, user }
}

export const getCurrentUser = cache(async (): Promise<AuthenticatedUser | null> => {
  const session = await getSession()
  return session?.user ?? null
})

export const requireAuth = cache(async (): Promise<AuthenticatedUser> => {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/auth/login')
  }

  return user
})
