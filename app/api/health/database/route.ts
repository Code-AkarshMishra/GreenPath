import { NextResponse } from 'next/server'
import { checkDatabaseConnection, DatabaseConnectionError, DatabaseSchemaError } from '@/lib/db'

export const runtime = 'nodejs'

export async function GET() {
  try {
    await checkDatabaseConnection()
    return NextResponse.json({ success: true, status: 'connected' })
  } catch (error) {
    if (error instanceof DatabaseConnectionError || error instanceof DatabaseSchemaError) {
      return NextResponse.json(
        {
          success: false,
          status: 'unavailable',
          error: error.message,
        },
        { status: 503 }
      )
    }

    console.error('Database health check error:', error)
    return NextResponse.json({ success: false, error: 'Database health check failed.' }, { status: 500 })
  }
}
