import type { QueryResultRow } from 'pg'
import { query } from '@/lib/db'
import type { SubscriptionPlan, User, UserPreferences } from '@/types'

export type UserRole = 'user' | 'admin' | 'enterprise'

export interface UserRecord extends QueryResultRow {
  id: string
  email: string
  name: string
  avatar: string | null
  password_hash: string
  role: UserRole
  subscription: SubscriptionPlan
  health_profile: Record<string, unknown>
  preferences: Partial<UserPreferences> | null
  created_at: Date
  updated_at: Date
}

export interface CreateUserInput {
  email: string
  name: string
  passwordHash: string
}

export const defaultUserPreferences: UserPreferences = {
  theme: 'dark',
  healthPriority: 70,
  preferredRouteType: 'balanced',
  showAQI: true,
  showTraffic: true,
  enableNotifications: true,
  aqi_sensitivity: 'medium',
}

function normalizePreferences(preferences: Partial<UserPreferences> | null): UserPreferences {
  return {
    ...defaultUserPreferences,
    ...(preferences ?? {}),
  }
}

export function toUserDTO(user: UserRecord): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatar: user.avatar,
    role: user.role,
    subscription: user.subscription,
    preferences: normalizePreferences(user.preferences),
    createdAt: user.created_at.toISOString(),
    updatedAt: user.updated_at.toISOString(),
  }
}

const safeUserSelect = `
  SELECT id, email, name, avatar, password_hash, role, subscription, health_profile, preferences, created_at, updated_at
  FROM users
`

export async function findUserRecordByEmail(email: string): Promise<UserRecord | null> {
  const [user] = await query<UserRecord>(
    `${safeUserSelect}
     WHERE email = $1 AND deleted_at IS NULL
     LIMIT 1`,
    [email]
  )

  return user ?? null
}

export async function findUserRecordById(userId: string): Promise<UserRecord | null> {
  const [user] = await query<UserRecord>(
    `${safeUserSelect}
     WHERE id = $1 AND deleted_at IS NULL
     LIMIT 1`,
    [userId]
  )

  return user ?? null
}

export async function findUserById(userId: string): Promise<User | null> {
  const user = await findUserRecordById(userId)
  return user ? toUserDTO(user) : null
}

export async function createUser(input: CreateUserInput): Promise<UserRecord> {
  const [createdUser] = await query<UserRecord>(
    `INSERT INTO users (email, name, password_hash, preferences)
     VALUES ($1, $2, $3, $4::jsonb)
     RETURNING id, email, name, avatar, password_hash, role, subscription, health_profile, preferences, created_at, updated_at`,
    [input.email, input.name, input.passwordHash, JSON.stringify(defaultUserPreferences)]
  )

  if (!createdUser) {
    throw new Error('User creation failed.')
  }

  return createdUser
}

export async function updateUserPreferences(userId: string, preferences: Partial<UserPreferences>): Promise<User | null> {
  const [updatedUser] = await query<UserRecord>(
    `UPDATE users
     SET preferences = COALESCE(preferences, '{}'::jsonb) || $2::jsonb,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING id, email, name, avatar, password_hash, role, subscription, health_profile, preferences, created_at, updated_at`,
    [userId, JSON.stringify(preferences)]
  )

  return updatedUser ? toUserDTO(updatedUser) : null
}
