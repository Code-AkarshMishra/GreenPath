# The Green Path - Deployment Guide

## Production Deployment

### Frontend Deployment (Vercel - Recommended)

1. **Push to GitHub**
```bash
git remote add origin https://github.com/yourname/the-green-path.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com
- Click "New Project"
- Import your GitHub repository
- Configure environment variables in Vercel dashboard

3. **Set Environment Variables**
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
OPENAI_API_KEY=
```

4. **Deploy**
```bash
git push main
```

### Backend Deployment Options

#### Option 1: Vercel Edge Functions
```bash
npm run build
vercel deploy
```

#### Option 2: Railway.app
1. Connect GitHub repository
2. Set environment variables
3. Railway automatically deploys on push

#### Option 3: AWS Lambda + API Gateway
```bash
npm install -g serverless
serverless deploy
```

### Database Setup (Supabase)

1. **Create Supabase Project**
- Go to https://supabase.com
- Create new project
- Wait for database initialization

2. **Run Migrations**
```bash
npm install -g supabase
supabase db push
```

3. **Setup Realtime**
- Enable Realtime in Supabase dashboard
- Configure RLS policies

4. **Backup Strategy**
- Enable automated backups in Supabase dashboard
- Setup S3 backup bucket

### Redis Setup (Caching)

#### Option 1: Redis Cloud
1. Go to https://redis.com/cloud
2. Create new database
3. Copy connection string to `REDIS_URL`

#### Option 2: Self-hosted
```bash
docker run -d -p 6379:6379 redis
```

### Environment Variables Checklist

```bash
# Frontend
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
NEXT_PUBLIC_OPENAI_ORG_ID=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Backend
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
REDIS_URL=
OPENAI_API_KEY=
STRIPE_SECRET_KEY=
JWT_SECRET=
NEXTAUTH_SECRET=

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
```

### SSL Certificate

Vercel automatically provides SSL certificates. For self-hosted:

```bash
sudo certbot certonly --standalone -d yourdomain.com
```

### Monitoring & Logging

#### Sentry Integration
```bash
npm install @sentry/nextjs
```

```javascript
// next.config.js
const withSentryConfig = require("@sentry/nextjs/withSentryConfig");

module.exports = withSentryConfig(nextConfig, {
  org: "your-org",
  project: "the-green-path",
});
```

#### Logs
- Vercel: Built-in logs dashboard
- Self-hosted: Use Winston or Pino for structured logging

### Performance Optimization

1. **Image Optimization**
```bash
npm install next-image-export-optimizer
```

2. **Code Splitting**
- Already configured in Next.js

3. **CDN Configuration**
- Vercel: Automatic Cloudflare integration
- Self-hosted: Setup Cloudflare

### Security Checklist

- [ ] Enable HTTPS
- [ ] Set secure cookies
- [ ] Configure CORS properly
- [ ] Setup rate limiting
- [ ] Enable security headers
- [ ] Database backups configured
- [ ] Secrets manager configured
- [ ] API keys rotated
- [ ] WAF rules configured
- [ ] DDoS protection enabled

### CI/CD Pipeline

### GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

### Rollback Procedure

```bash
# Vercel rollback
vercel rollback

# GitHub rollback
git revert <commit-hash>
git push origin main
```

### Performance Metrics

Target metrics:
- **FCP**: < 1.5s
- **LCP**: < 2.5s
- **CLS**: < 0.1
- **TTL**: < 100ms
- **API Response**: < 200ms

Monitor with:
- Vercel Analytics
- Web Vitals
- Sentry performance monitoring

### Scaling Strategy

1. **Horizontal Scaling**
- Use serverless functions for automatic scaling
- Database: Supabase auto-scales

2. **Vertical Scaling**
- Increase server resources if needed
- Upgrade Redis tier

3. **Caching Strategy**
- Redis for session data
- Vercel edge caching

4. **Database Optimization**
- Add indexes on frequently queried columns
- Implement query optimization
- Archive old analytics data

### Monitoring & Alerts

Setup alerts for:
- High error rate
- Slow response times
- Database connection errors
- API quota usage
- Memory/CPU usage

---

**For support:** support@thegreenpath.app
