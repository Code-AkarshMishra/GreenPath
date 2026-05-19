# The Green Path Developer Setup Guide

## 1. Requirements

Install:

- Node.js 20 or newer
- npm
- PostgreSQL 15 or newer
- Git

Optional:

- pgAdmin
- TablePlus
- DBeaver
- Docker Desktop

## 2. Install Dependencies

```bash
npm.cmd install
```

## 3. Environment Variables

Create or update `.env.local`.

Minimum required values:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=The Green Path

DATABASE_URL=postgresql://postgres:your_password@127.0.0.1:5432/green_path
JWT_SECRET=replace_this_with_a_long_random_secret
```

Recommended JWT secret:

```bash
openssl rand -base64 32
```

On Windows without OpenSSL, use a password manager or another secure random string generator.

## 4. PostgreSQL Setup

### 4.1 What DATABASE_URL Means

Example:

```env
DATABASE_URL=postgresql://postgres:your_password@127.0.0.1:5432/green_path
```

Breakdown:

| Part | Meaning |
|---|---|
| `postgresql://` | Protocol, tells the app this is PostgreSQL |
| `postgres` | Database username |
| `your_password` | Password for that PostgreSQL user |
| `127.0.0.1` | Host machine, local computer |
| `5432` | Default PostgreSQL port |
| `green_path` | Database name |

Replace `your_password` with your real PostgreSQL password.

### 4.2 Create the Database

Command:

```bash
createdb green_path
```

Meaning:

- `createdb` is a PostgreSQL command-line tool.
- `green_path` is the database name being created.

If your PostgreSQL user requires a username:

```bash
createdb -U postgres green_path
```

### 4.3 Apply the Schema

Command:

```bash
psql "postgresql://postgres:your_password@127.0.0.1:5432/green_path" -f database/schema.sql
```

Meaning:

- `psql` is the PostgreSQL command-line client.
- The quoted URL tells `psql` which database to connect to.
- `-f database/schema.sql` tells PostgreSQL to execute the SQL file.
- `database/schema.sql` creates tables such as `users`, `routes`, `health_metrics`, and more.

## 5. Can MongoDB URL Be Used in DATABASE_URL?

No.

This project currently uses the `pg` package and SQL queries. Therefore `DATABASE_URL` must be a PostgreSQL connection string.

Do not put this into `DATABASE_URL`:

```env
DATABASE_URL=mongodb+srv://...
```

That will not work with the current code.

If you want MongoDB later, add a separate variable:

```env
MONGODB_URL=mongodb+srv://username:password@cluster.example.mongodb.net/green_path
```

Then you would also need to:

- Install MongoDB driver or Mongoose
- Create MongoDB models
- Rewrite the data access layer
- Replace SQL queries in `lib/users.ts` and other database modules

For the current project, use PostgreSQL.

## 6. Run the App

```bash
npm.cmd run dev
```

Open:

```txt
http://localhost:3000
```

## 7. Database Health Check

Open:

```txt
http://localhost:3000/api/health/database
```

Success response:

```json
{
  "success": true,
  "status": "connected"
}
```

If unavailable, the response explains whether PostgreSQL is unreachable or the schema is missing.

## 8. Verification Commands

```bash
npm.cmd run type-check
npx.cmd eslint .
npm.cmd run build
```

Note: `next/font` may need internet access during production build to fetch Google Fonts.

