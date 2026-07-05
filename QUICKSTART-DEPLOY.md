# AI Creative Suite - Quick Start Deployment Guide

Get your app live in 5 minutes!

---

## Step 1: Create GitHub Repository (2 minutes)

```bash
# Navigate to project
cd /home/ubuntu/ai-creative-suite

# Initialize git
git init
git add .
git commit -m "Initial commit: AI Creative Suite"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ai-creative-suite.git
git branch -M main
git push -u origin main
```

---

## Step 2: Setup Vercel (1 minute)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Login and deploy
vercel login
cd /home/ubuntu/ai-creative-suite
vercel link
vercel deploy --prod
```

**Your web app is now live at:** `https://ai-creative-suite.vercel.app`

---

## Step 3: Setup EAS Mobile (2 minutes)

```bash
# Install EAS CLI
pnpm add -g eas-cli

# Login to Expo
eas login

# Build for mobile
cd /home/ubuntu/ai-creative-suite
eas build --platform all --non-interactive
```

**Your mobile app is building!** Check status at: `https://expo.dev/builds`

---

## Step 4: Add GitHub Secrets (Optional but Recommended)

1. Go to your GitHub repo → **Settings → Secrets and variables → Actions**
2. Add these secrets:
   - `VERCEL_TOKEN` (from https://vercel.com/account/tokens)
   - `VERCEL_ORG_ID` (from Vercel dashboard)
   - `VERCEL_PROJECT_ID` (from Vercel dashboard)
   - `EXPO_TOKEN` (from https://expo.dev/settings/tokens)

Now every push to `main` will automatically deploy!

---

## Step 5: Test Your Deployment

### Web App
```bash
# Visit your live web app
open https://ai-creative-suite.vercel.app
```

### Mobile App
```bash
# Test in Expo Go
# Scan QR code from: https://expo.dev/builds

# Or test locally
pnpm dev:metro
```

---

## Verify Everything Works

✅ **Web App:** https://ai-creative-suite.vercel.app
✅ **GitHub:** https://github.com/YOUR_USERNAME/ai-creative-suite
✅ **Mobile:** Check Expo dashboard
✅ **CI/CD:** Check GitHub Actions tab

---

## Common Commands

```bash
# Deploy web app
vercel deploy --prod

# Build mobile app
eas build --platform all

# View deployment status
vercel logs --prod

# Check EAS builds
eas build:list

# Sync to GitHub
git add .
git commit -m "Update"
git push origin main
```

---

## Next Steps

1. ✅ Deploy to Vercel (web)
2. ✅ Build with EAS (mobile)
3. ⬜ Submit to App Stores (iOS/Android)
4. ⬜ Setup custom domain
5. ⬜ Configure monitoring

See `DEPLOYMENT.md` for detailed instructions.

---

## Need Help?

- **Vercel Issues:** https://vercel.com/support
- **Expo Issues:** https://expo.dev/support
- **GitHub Issues:** https://github.com/support

---

**🚀 Your app is now live and public!**
