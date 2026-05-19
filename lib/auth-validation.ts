export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput extends LoginInput {
  name: string
}

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; error: string }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email: unknown): string {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

function normalizeString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function validateLoginInput(input: unknown): ValidationResult<LoginInput> {
  if (!input || typeof input !== 'object') {
    return { success: false, error: 'Invalid request body.' }
  }

  const body = input as Record<string, unknown>
  const email = normalizeEmail(body.email)
  const password = typeof body.password === 'string' ? body.password : ''

  if (!emailPattern.test(email)) {
    return { success: false, error: 'Enter a valid email address.' }
  }

  if (!password) {
    return { success: false, error: 'Password is required.' }
  }

  return { success: true, data: { email, password } }
}

export function validateRegisterInput(input: unknown): ValidationResult<RegisterInput> {
  const loginResult = validateLoginInput(input)

  if (!loginResult.success) {
    return loginResult
  }

  const body = input as Record<string, unknown>
  const name = normalizeString(body.name)

  if (name.length < 2) {
    return { success: false, error: 'Name must be at least 2 characters.' }
  }

  if (loginResult.data.password.length < 8) {
    return { success: false, error: 'Password must be at least 8 characters.' }
  }

  return {
    success: true,
    data: {
      ...loginResult.data,
      name,
    },
  }
}
