import { NextResponse } from 'next/server'
import { AuthError, loginUser, setAuthCookie, validateLoginInput } from '@/lib/auth'
import { DatabaseConnectionError, DatabaseSchemaError } from '@/lib/db'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()
    const validation = validateLoginInput(body)

    if (!validation.success) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 })
    }

    const { token, user } = await loginUser(validation.data)
    const response = NextResponse.json({ success: true, user })
    setAuthCookie(response, token)

    return response
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ success: false, error: error.message }, { status: error.status })
    }

    if (error instanceof DatabaseConnectionError || error instanceof DatabaseSchemaError) {
      return NextResponse.json({ success: false, error: error.message }, { status: 503 })
    }

    console.error('Login error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 })
  }
}
