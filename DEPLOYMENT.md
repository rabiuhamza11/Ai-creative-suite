# AI Creative Suite - Deployment Guide

This guide covers deploying the AI Creative Suite to production across multiple platforms: web (Vercel), mobile (EAS), and GitHub integration.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [GitHub Setup](#github-setup)
3. [Web Deployment (Vercel)](#web-deployment-vercel)
4. [Mobile Deployment (EAS)](#mobile-deployment-eas)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Automatic Sync](#automatic-sync)
7. [Monitoring & Troubleshooting](#monitoring--troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:

- **Node.js** 22.13.0+ installed
- **pnpm** 9.12.0+ installed
- **Git** configured with your credentials
- **GitHub** account and repository
- **Vercel** account (for web deployment)
- **Expo** account (for mobile deployment)
- **EAS CLI** installed (`pnpm add -g eas-cli`)

### Install Required Tools

```bash
# Install Node.js (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm
npm install -g pnpm@9.12.0

# Install EAS CLI
pnpm add -g eas-cli

# Install Vercel CLI
pnpm add -g vercel
```

---

## GitHub Setup

### 1. Create GitHub Repository

```bash
# Initialize git in project (if not already done)
cd /home/ubuntu/ai-creative-suite
git init
git add .
git commit -m "Initial commit: AI Creative Suite"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/ai-creative-suite.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Configure GitHub Secrets

Add the following secrets to your GitHub repository settings:

1. Go to **Settings → Secrets and variables → Actions**
2. Add these secrets:

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `VERCEL_TOKEN` | Your Vercel token | For Vercel deployments |
| `VERCEL_ORG_ID` | Your Vercel org ID | Vercel organization ID |
| `VERCEL_PROJECT_ID` | Your Vercel project ID | Vercel project ID |
| `EXPO_TOKEN` | Your Expo token | For EAS deployments |
| `DATABASE_URL` | Your database URL | Production database connection |
| `BUILT_IN_FORGE_API_KEY` | Your API key | AI/LLM API key |

### 3. Get Your Tokens

**Vercel Token:**
```bash
vercel login
vercel link
# Tokens available at: https://vercel.com/account/tokens
```

**Expo Token:**
```bash
eas login
# Tokens available at: https://expo.dev/settings/tokens
```

---

## Web Deployment (Vercel)

### 1. Create Vercel Project

```bash
# Login to Vercel
vercel login

# Link project
cd /home/ubuntu/ai-creative-suite
vercel link

# Deploy
vercel deploy --prod
```

### 2. Configure Environment Variables

In Vercel dashboard:

1. Go to **Settings → Environment Variables**
2. Add production variables:
   - `DATABASE_URL`
   - `BUILT_IN_FORGE_API_URL`
   - `BUILT_IN_FORGE_API_KEY`
   - `NODE_ENV=production`

### 3. Automatic Deployments

Vercel automatically deploys on every push to `main` branch.

**Deployment URL:** `https://ai-creative-suite.vercel.app`

---

## Mobile Deployment (EAS)

### 1. Initialize EAS Project

```bash
cd /home/ubuntu/ai-creative-suite
eas init --id YOUR_PROJECT_ID
```

### 2. Configure EAS Build

Edit `eas.json`:

```json
{
  "build": {
    "production": {
      "distribution": "store",
      "ios": {
        "buildType": "archive"
      },
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

### 3. Build for Production

```bash
# Build for both iOS and Android
eas build --platform all --non-interactive

# Build for specific platform
eas build --platform ios
eas build --platform android
```

### 4. Submit to App Stores

**iOS App Store:**
```bash
eas submit --platform ios --latest
```

**Google Play Store:**
```bash
eas submit --platform android --latest
```

### 5. Configure App Store Credentials

In `eas.json`, add:

```json
{
  "submit": {
    "production": {
      "ios": {
        "ascAppId": "YOUR_APP_ID",
        "appleId": "YOUR_APPLE_ID",
        "appleTeamId": "YOUR_TEAM_ID"
      },
      "android": {
        "serviceAccount": "path/to/service-account.json",
        "track": "production"
      }
    }
  }
}
```

---

## CI/CD Pipeline

### GitHub Actions Workflow

The project includes `.github/workflows/deploy.yml` which:

1. **Triggers on:** Push to `main` or `develop` branches
2. **Steps:**
   - Install dependencies
   - Run type checking and linting
   - Build application
   - Deploy to Vercel (web)
   - Deploy to EAS (mobile)
   - Sync to GitHub
   - Notify deployment status

### View Deployment Status

1. Go to **Actions** tab in GitHub
2. Click on the latest workflow run
3. View build logs and deployment status

---

## Automatic Sync

### What Gets Synced

- ✅ Source code
- ✅ Configuration files
- ✅ Database schema
- ✅ API routes
- ✅ Deployment reports
- ✅ Documentation

### Manual Sync

```bash
# Run deployment script
./scripts/deploy.sh

# Or manually sync
git add .
git commit -m "chore: sync changes"
git push origin main
```

### Automatic Sync Schedule

The CI/CD pipeline automatically syncs on every push. For scheduled syncs, add a cron job:

```bash
# Add to crontab (runs daily at 2 AM)
0 2 * * * cd /home/ubuntu/ai-creative-suite && ./scripts/deploy.sh
```

---

## Monitoring & Troubleshooting

### View Deployment Logs

**Vercel:**
```bash
vercel logs --prod
```

**EAS:**
```bash
eas build:list
eas build:view BUILD_ID
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Build fails with "dependencies not found" | Run `pnpm install --frozen-lockfile` |
| Vercel deployment fails | Check environment variables in Vercel dashboard |
| EAS build fails | Run `eas build --platform android --local` to debug locally |
| GitHub sync fails | Check git credentials: `git config --global user.email` |
| App crashes on launch | Check logs: `eas build:view BUILD_ID` |

### Rollback Deployment

**Vercel:**
```bash
vercel rollback
```

**EAS:**
```bash
# Rebuild previous version
eas build --platform all --non-interactive
```

---

## Deployment Checklist

Before deploying to production:

- [ ] All tests passing (`pnpm test`)
- [ ] No TypeScript errors (`pnpm check`)
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] API keys and tokens valid
- [ ] Code reviewed and merged to main
- [ ] Changelog updated
- [ ] Version bumped in `app.config.ts`

---

## Post-Deployment

### Verify Deployment

1. **Web:** Visit https://ai-creative-suite.vercel.app
2. **Mobile:** Test in Expo Go or download from app stores
3. **API:** Test endpoints: `curl https://api.ai-creative-suite.vercel.app/api/health`

### Monitor Performance

- Vercel Analytics: https://vercel.com/dashboard
- Expo Dashboard: https://expo.dev/projects
- GitHub Actions: https://github.com/YOUR_USERNAME/ai-creative-suite/actions

### Update DNS (if using custom domain)

```bash
# Add CNAME record pointing to Vercel
CNAME: ai-creative-suite.vercel.app
```

---

## Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **Expo Docs:** https://docs.expo.dev
- **EAS Build:** https://docs.expo.dev/build/introduction/
- **GitHub Actions:** https://docs.github.com/en/actions

---

## Next Steps

1. Create GitHub repository
2. Add secrets to GitHub
3. Deploy to Vercel
4. Build with EAS
5. Submit to app stores
6. Monitor deployments
7. Set up custom domain

For questions or issues, check the troubleshooting section above.
