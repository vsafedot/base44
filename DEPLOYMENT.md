# Deployment Guide

## Quick Deploy Options

### Option 1: Docker (Recommended for Demo)

```bash
# Clone repository
git clone <your-repo-url>
cd config-app-generator

# Start all services
docker-compose up --build

# Access:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# Database: localhost:5432
```

### Option 2: Local Development

```bash
# 1. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 2. Setup environment
cp backend/.env.example backend/.env
# Edit backend/.env with your database URL

# 3. Create database
createdb configapp

# 4. Start backend
cd backend && npm run dev

# 5. Start frontend (new terminal)
cd frontend && npm run dev
```

## Production Deployment

### Backend Deployment (Railway/Heroku/Render)

#### Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Create project
railway init

# Add PostgreSQL
railway add

# Deploy
railway up

# Set environment variables in Railway dashboard
```

#### Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Deploy
git push heroku main

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
```

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Set environment variables in Vercel dashboard:
# NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

### Frontend Deployment (Netlify)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
cd frontend
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-super-secret-jwt-key-change-this
GROK_API_KEY=your-grok-api-key-optional
GOOGLE_CLIENT_ID=your-google-client-id-optional
GOOGLE_CLIENT_SECRET=your-google-client-secret-optional
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id-optional
```

## Database Setup

### Local PostgreSQL
```bash
# Create database
createdb configapp

# Or using psql
psql -U postgres
CREATE DATABASE configapp;
\q
```

### Managed PostgreSQL (Production)

#### Supabase
1. Go to https://supabase.com
2. Create new project
3. Get connection string from Settings > Database
4. Use in DATABASE_URL

#### Neon
1. Go to https://neon.tech
2. Create new project
3. Get connection string
4. Use in DATABASE_URL

#### Railway PostgreSQL
```bash
railway add
# Select PostgreSQL
# Connection string auto-added to environment
```

## SSL/HTTPS Setup

### Backend
```javascript
// For production, add to backend/src/index.ts
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('path/to/private-key.pem'),
  cert: fs.readFileSync('path/to/certificate.pem')
};

https.createServer(options, app).listen(PORT);
```

### Frontend
Vercel and Netlify provide automatic HTTPS.

## Performance Optimization

### Backend
```javascript
// Add compression
import compression from 'compression';
app.use(compression());

// Add rate limiting
import rateLimit from 'express-rate-limit';
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

### Frontend
```javascript
// next.config.js
module.exports = {
  compress: true,
  images: {
    domains: ['your-cdn.com'],
  },
  experimental: {
    optimizeCss: true,
  }
}
```

## Monitoring

### Backend Logging
```bash
# Use PM2 for process management
npm install -g pm2
pm2 start dist/index.js --name config-app-backend
pm2 logs
pm2 monit
```

### Error Tracking
```bash
# Add Sentry
npm install @sentry/node

# In backend/src/index.ts
import * as Sentry from '@sentry/node';
Sentry.init({ dsn: 'your-sentry-dsn' });
```

## Backup Strategy

### Database Backups
```bash
# Manual backup
pg_dump -U postgres configapp > backup.sql

# Restore
psql -U postgres configapp < backup.sql

# Automated (cron)
0 2 * * * pg_dump -U postgres configapp > /backups/configapp-$(date +\%Y\%m\%d).sql
```

## Security Checklist

- [ ] Change JWT_SECRET to strong random string
- [ ] Use HTTPS in production
- [ ] Enable CORS only for your frontend domain
- [ ] Set secure cookie flags
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Validate all inputs
- [ ] Use prepared statements (already done)
- [ ] Keep dependencies updated
- [ ] Enable database SSL

## Scaling Considerations

### Horizontal Scaling
```yaml
# docker-compose.yml for multiple backend instances
services:
  backend:
    deploy:
      replicas: 3
  
  nginx:
    image: nginx
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    ports:
      - "80:80"
```

### Database Connection Pooling
Already implemented with pg.Pool. Adjust pool size:
```javascript
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // max connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
```

## Troubleshooting

### Backend won't start
```bash
# Check logs
npm run dev

# Common issues:
# 1. Database not running
# 2. Wrong DATABASE_URL
# 3. Port already in use
```

### Frontend can't connect to backend
```bash
# Check NEXT_PUBLIC_API_URL in .env.local
# Check CORS settings in backend
# Check backend is running
```

### Database connection errors
```bash
# Test connection
psql $DATABASE_URL

# Check:
# 1. Database exists
# 2. User has permissions
# 3. Host is reachable
# 4. SSL settings if required
```

## Health Checks

### Backend Health Endpoint
Already implemented at `/health`

```bash
curl http://localhost:5000/health
# Should return: {"status":"ok","timestamp":"..."}
```

### Monitoring Script
```bash
#!/bin/bash
while true; do
  curl -f http://localhost:5000/health || echo "Backend down!"
  sleep 60
done
```

## CI/CD Pipeline

### GitHub Actions Example
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend && npm install
          cd ../frontend && npm install
      
      - name: Build
        run: |
          cd backend && npm run build
          cd ../frontend && npm run build
      
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## Cost Estimation

### Free Tier Options
- **Frontend**: Vercel (Free)
- **Backend**: Railway ($5/month with free trial)
- **Database**: Supabase (Free tier: 500MB)
- **Total**: ~$5/month or free with trials

### Production Scale
- **Frontend**: Vercel Pro ($20/month)
- **Backend**: Railway Pro ($20/month)
- **Database**: Supabase Pro ($25/month)
- **Total**: ~$65/month

## Support

For issues:
1. Check logs
2. Review environment variables
3. Test database connection
4. Check network/firewall
5. Review documentation

## Next Steps After Deployment

1. Test all features
2. Setup monitoring
3. Configure backups
4. Enable SSL
5. Setup custom domain
6. Add analytics
7. Configure error tracking
8. Setup CI/CD
9. Load testing
10. Security audit
