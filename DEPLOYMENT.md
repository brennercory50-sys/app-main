# Deployment Guide

## GitHub Repository
**URL:** https://github.com/brennercory50-sys/app-main

## Deploy to Railway

### Option 1: Via Railway Dashboard (Recommended)

1. Go to [railway.app](https://railway.app)
2. Sign in with your GitHub account
3. Click "Create New Project" → "Deploy from GitHub repo"
4. Select `brennercory50-sys/app-main`
5. Railway will auto-detect the Dockerfile
6. Add Environment Variables:
   ```
   MONGO_URL=your-mongodb-connection-string
   DB_NAME=tattoo_app
   JWT_SECRET=your-secret-key-min-32-chars
   TWILIO_ACCOUNT_SID=your-account-sid
   TWILIO_AUTH_TOKEN=your-auth-token
   TWILIO_PHONE_NUMBER=+1XXXXXXXXXX
   ARTIST_PHONE=+1XXXXXXXXXX
   ADMIN_EMAIL=admin@corywile.com
   ADMIN_PASSWORD=your-secure-password
   CORS_ORIGINS=https://yourdomain.com
   ```
7. Click "Deploy"

### Option 2: Via Railway CLI

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login to Railway
railway login

# Link to project
cd app-main
railway link

# Deploy
railway up
```

### Option 3: GitHub Actions (Auto-Deploy on Push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Railway

on:
  push:
    branches: [master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        uses: railwayapp/railway-action@v1
        with:
          token: ${{ secrets.RAILWAY_TOKEN }}
```

## Environment Variables Required

### Critical (Must Set)
- `MONGO_URL` - MongoDB connection string
- `DB_NAME` - Database name (tattoo_app)
- `JWT_SECRET` - Min 32 characters, keep secret

### Optional (Notifications)
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_PHONE_NUMBER`
- `ARTIST_PHONE`

### Admin Access
- `ADMIN_EMAIL` - Email for admin account
- `ADMIN_PASSWORD` - Password for admin account

### CORS
- `CORS_ORIGINS` - Comma-separated allowed origins

## Health Check

The deployment includes a health check endpoint: `GET /api/stats`

Railway will automatically restart the app if it becomes unhealthy.

## Logs

View logs in Railway dashboard:
1. Go to your project
2. Click "Logs" tab
3. Monitor for errors

## Rollback

To rollback to a previous version:
1. Go to Railway dashboard
2. Click "Deployments"
3. Click "Redeploy" on a previous deployment

## Monitoring

### Performance
- Railway dashboard shows CPU, Memory, Network usage
- Monitor response times and error rates

### Security
- All environment variables are encrypted
- SSL/TLS certificate auto-generated
- HTTPS enforced

## Post-Deployment Verification

1. **Check API is running:**
   ```bash
   curl https://your-railway-domain.railway.app/api/stats
   ```

2. **Test registration:**
   ```bash
   curl -X POST https://your-railway-domain.railway.app/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"SecurePass123!","name":"Test"}'
   ```

3. **Verify cookies are secure:**
   - Open browser DevTools
   - Login to admin panel
   - Check Cookies → Domain → access_token should have:
     - ✅ Secure flag
     - ✅ HTTPOnly flag
     - ✅ SameSite=Strict

## Troubleshooting

### App won't start
- Check logs for errors
- Verify all required env vars are set
- Check MongoDB connection string

### CORS errors
- Update `CORS_ORIGINS` env var
- Must include `https://` prefix

### Cookies not being set
- Verify deployment uses HTTPS (not HTTP)
- Check `secure=True` is in code (it is, post-fix)

## Database Backups

MongoDB Atlas automatic backups:
1. Go to your Atlas cluster
2. Click "Backup" tab
3. Configure backup schedule
4. Keep at least 7-day retention

## Security Checklist

- [x] Secure cookies enabled (secure=True, samesite=Strict)
- [x] Input validation enabled (enums, Field constraints)
- [x] ObjectId validation enabled
- [ ] MongoDB IP whitelist configured
- [ ] Regular security updates applied
- [ ] Error logs monitored
- [ ] Admin credentials changed from defaults

---

**Deployment Status:** Ready to deploy  
**Last Updated:** 2026-07-14
