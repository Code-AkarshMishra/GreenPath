# The Green Path User Manual

Version: 1.0  
Last updated: May 19, 2026

## 1. Overview

The Green Path is an eco-tech route planning application that helps users choose healthier routes based on air quality, traffic, construction zones, and environmental risk factors.

The application includes:

- A public landing page
- User registration and login
- JWT authentication with HTTP-only cookies
- Protected dashboard pages
- Route planner interface
- Analytics dashboard
- Settings interface
- API routes for auth, database health, route optimization, and AI chat

## 2. Recommended Browsers

Use a modern browser:

- Google Chrome
- Microsoft Edge
- Firefox
- Safari

For best results, use Chrome or Edge during local development.

## 3. Getting Started as a User

### 3.1 Open the Application

Start the development server:

```bash
npm.cmd run dev
```

Then open:

```txt
http://localhost:3000
```

If port `3000` is already in use, Next.js may choose another port such as:

```txt
http://localhost:3001
```

### 3.2 Landing Page

The landing page introduces The Green Path and includes:

- Top navigation
- Hero section
- Feature cards
- Dashboard preview
- Workflow section
- Pricing section
- Call-to-action section
- Footer

Primary actions:

- `Start Free` opens the signup page.
- `Login` opens the login page.
- `View Live Demo` scrolls to the dashboard preview.
- Navigation items scroll to page sections.

### 3.3 Create an Account

Open:

```txt
http://localhost:3000/auth/signup
```

Enter:

- Full name
- Email address
- Password
- Confirm password

Then accept the terms checkbox and click `Create Account`.

Important: registration requires PostgreSQL to be running and `DATABASE_URL` to be correctly configured.

### 3.4 Log In

Open:

```txt
http://localhost:3000/auth/login
```

Enter:

- Email
- Password

After successful login, the app redirects to:

```txt
/dashboard
```

### 3.5 Dashboard

The dashboard shows:

- Current AQI
- Health score
- Journeys today
- Pollution savings
- Recent journeys
- Health insights
- Alerts

Main actions:

- `Start New Journey` opens `/dashboard/map`.
- `View All` opens `/dashboard/map`.
- `View Detailed Analytics` opens `/dashboard/analytics`.

### 3.6 Route Planner

Open:

```txt
/dashboard/map
```

Use the form:

- `From`: starting location
- `To`: destination
- `Swap`: swaps origin and destination
- `Search`: shows recommended routes
- `Filters`: reserved for route filtering controls

Route results include:

- Healthiest route
- Fastest route
- Balanced route

### 3.7 Analytics

Open:

```txt
/dashboard/analytics
```

This page displays:

- Total routes
- Average health score
- Average AQI
- CO2 saved
- Health score trend
- AQI distribution
- Detailed statistics

### 3.8 Settings

Open:

```txt
/dashboard/settings
```

Settings sections:

- Account
- Notifications
- Privacy and security
- Preferences
- Data and storage

### 3.9 Logout

Use the logout icon in the dashboard sidebar. This clears the secure auth cookie and returns the user to `/auth/login`.

## 4. Error Messages

### 4.1 PostgreSQL Not Reachable

If signup/login shows:

```txt
PostgreSQL is not reachable. Check DATABASE_URL and make sure the database server is running.
```

That means the app cannot connect to PostgreSQL.

Check:

- PostgreSQL is installed
- PostgreSQL service is running
- `.env.local` has the correct `DATABASE_URL`
- The `green_path` database exists
- `database/schema.sql` has been applied

### 4.2 Invalid Email or Password

This means the user exists check failed or the password does not match the stored bcrypt hash.

### 4.3 Missing Schema

If the API says the schema is missing or outdated, run:

```bash
psql "postgresql://postgres:your_password@127.0.0.1:5432/green_path" -f database/schema.sql
```

## 5. Screenshot Attachment Guide

Attach the following screenshots to reports, presentations, or documentation:

| Screenshot | Page | Suggested File Name |
|---|---|---|
| Landing page hero | `/` | `01-landing-hero.png` |
| Mobile navigation menu | `/` mobile viewport | `02-mobile-navigation.png` |
| Feature section | `/#features` | `03-features.png` |
| Dashboard preview | `/#demo` | `04-dashboard-preview.png` |
| Signup page | `/auth/signup` | `05-signup.png` |
| Login page | `/auth/login` | `06-login.png` |
| Dashboard home | `/dashboard` | `07-dashboard.png` |
| Route planner | `/dashboard/map` | `08-route-planner.png` |
| Analytics | `/dashboard/analytics` | `09-analytics.png` |
| Settings | `/dashboard/settings` | `10-settings.png` |

Recommended screenshot sizes:

- Desktop: `1440 x 1000`
- Laptop: `1366 x 768`
- Tablet: `768 x 1024`
- Mobile: `390 x 844`

## 6. Basic User Flow

1. User opens the landing page.
2. User clicks `Start Free`.
3. User creates an account.
4. Server hashes the password with bcrypt.
5. Server stores the user in PostgreSQL.
6. Server creates a JWT.
7. JWT is stored in an HTTP-only cookie.
8. User is redirected to `/dashboard`.
9. Protected dashboard routes are guarded by `proxy.ts`.

## 7. Admin Notes

This project does not use:

- NextAuth
- Supabase Auth
- MongoDB for auth

Authentication is custom and uses:

- PostgreSQL
- bcrypt
- jsonwebtoken
- HTTP-only cookies
- Next.js Proxy route protection

