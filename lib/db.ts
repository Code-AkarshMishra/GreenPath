import { Pool, type PoolClient, type QueryResultRow } from 'pg'

declare global {
  var greenPathPgPool: Pool | undefined
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    throw new Error('DATABASE_URL is required for PostgreSQL access.')
  }

  return new Pool({
    connectionString,
    max: 10,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  })
}

export const db = globalThis.greenPathPgPool ?? createPool()

if (process.env.NODE_ENV !== 'production') {
  globalThis.greenPathPgPool = db
}

export class DatabaseConnectionError extends Error {
  constructor(
    message = 'PostgreSQL is not reachable. Check DATABASE_URL and make sure the database server is running.'
  ) {
    super(message)
    this.name = 'DatabaseConnectionError'
  }
}

export class DatabaseSchemaError extends Error {
  constructor(message = 'PostgreSQL is reachable, but the application schema is not initialized.') {
    super(message)
    this.name = 'DatabaseSchemaError'
  }
}

function getDatabaseErrorCode(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string') {
    return error.code
  }

  if (error instanceof AggregateError) {
    return error.errors
      .map((childError) => getDatabaseErrorCode(childError))
      .find((code): code is string => Boolean(code))
  }

  return undefined
}

function normalizeDatabaseError(error: unknown): Error {
  const code = getDatabaseErrorCode(error)

  if (code === 'ECONNREFUSED' || code === 'ENOTFOUND' || code === 'ETIMEDOUT') {
    return new DatabaseConnectionError()
  }

  if (code === '3D000') {
    return new DatabaseConnectionError('The configured PostgreSQL database does not exist. Create it or update DATABASE_URL.')
  }

  if (code === '28P01') {
    return new DatabaseConnectionError('PostgreSQL rejected the configured username or password. Update DATABASE_URL.')
  }

  if (code === '42P01' || code === '42703') {
    return new DatabaseSchemaError('Database schema is missing or outdated. Run database/schema.sql against your PostgreSQL database.')
  }

  return error instanceof Error ? error : new Error('Unknown database error.')
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  try {
    const result = await db.query<T>(text, params)
    return result.rows
  } catch (error) {
    throw normalizeDatabaseError(error)
  }
}

export async function transaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
  let client: PoolClient

  try {
    client = await db.connect()
  } catch (error) {
    throw normalizeDatabaseError(error)
  }

  try {
    await client.query('BEGIN')
    const result = await callback(client)
    await client.query('COMMIT')
    return result
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function checkDatabaseConnection(): Promise<void> {
  await query('SELECT 1 AS ok')
}
