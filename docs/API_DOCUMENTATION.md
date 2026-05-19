# The Green Path API Documentation

Base URL in development:

```txt
http://localhost:3000/api
```

## 1. Auth APIs

### 1.1 Register

Endpoint:

```txt
POST /api/auth/register
```

Request:

```json
{
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "password": "StrongPassword123"
}
```

Success:

```json
{
  "success": true,
  "message": "Registration successful.",
  "user": {
    "id": "uuid",
    "email": "alex@example.com",
    "name": "Alex Johnson",
    "avatar": null,
    "role": "user",
    "subscription": "free",
    "preferences": {},
    "createdAt": "2026-05-19T00:00:00.000Z",
    "updatedAt": "2026-05-19T00:00:00.000Z"
  }
}
```

Behavior:

- Validates input
- Hashes password with bcrypt
- Creates PostgreSQL user
- Signs JWT
- Sets HTTP-only auth cookie

### 1.2 Login

Endpoint:

```txt
POST /api/auth/login
```

Request:

```json
{
  "email": "alex@example.com",
  "password": "StrongPassword123"
}
```

Behavior:

- Finds user by email
- Compares bcrypt password hash
- Signs JWT
- Sets HTTP-only auth cookie

### 1.3 Logout

Endpoint:

```txt
POST /api/auth/logout
```

Behavior:

- Clears HTTP-only auth cookie

### 1.4 Current User

Endpoint:

```txt
GET /api/auth/me
```

Behavior:

- Reads auth cookie
- Verifies JWT
- Returns the current authenticated user

## 2. Health APIs

### 2.1 Database Health

Endpoint:

```txt
GET /api/health/database
```

Success:

```json
{
  "success": true,
  "status": "connected"
}
```

Failure:

```json
{
  "success": false,
  "status": "unavailable",
  "error": "PostgreSQL is not reachable. Check DATABASE_URL and make sure the database server is running."
}
```

## 3. Route APIs

### 3.1 Optimize Route

Endpoint:

```txt
POST /api/routes/optimize
```

Request:

```json
{
  "origin": {
    "lat": 26.8467,
    "lng": 80.9462,
    "address": "Lucknow"
  },
  "destination": {
    "lat": 26.9124,
    "lng": 80.9561,
    "address": "Destination"
  },
  "userPreferences": {
    "healthPriority": 80,
    "preferredRouteType": "healthiest"
  }
}
```

Current status:

- Mock route response exists
- Real map/routing provider integration is still needed

## 4. AI APIs

### 4.1 AI Chat

Endpoint:

```txt
POST /api/ai/chat
```

Request:

```json
{
  "messages": [
    {
      "role": "user",
      "content": "Which route is healthiest today?"
    }
  ],
  "context": {
    "currentLocation": "Home",
    "destination": "Office"
  }
}
```

Current status:

- Mock response exists
- OpenAI integration is still needed

## 5. External APIs to Connect

Required for full production behavior:

| Purpose | Recommended Service | Env Variable |
|---|---|---|
| PostgreSQL database | Local PostgreSQL, Neon, Railway, Supabase Postgres, Render Postgres | `DATABASE_URL` |
| Maps and routing | Mapbox Directions API or Google Maps Directions API | `NEXT_PUBLIC_MAPBOX_TOKEN` or `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` |
| Air quality data | OpenAQ, WAQI, CPCB, AirVisual | add provider-specific key |
| AI chat/recommendations | OpenAI API | `OPENAI_API_KEY` |
| Payments | Stripe | `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` |
| Cache/rate limits | Redis | `REDIS_URL` |

## 6. Internal Routes Protected by Auth

Protected by `proxy.ts`:

```txt
/dashboard
/dashboard/map
/dashboard/analytics
/dashboard/settings
```

Unauthenticated users are redirected to:

```txt
/auth/login
```

