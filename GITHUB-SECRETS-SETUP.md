# GitHub Secrets Setup Guide

This guide will help you add all necessary secrets to enable automatic CI/CD deployments.

## Secrets to Add

Add these secrets to: **https://github.com/rabiuhamza11/Ai-creative-suite/settings/secrets/actions**

### 1. VERCEL_TOKEN
- **Value:** `kBKs2lry45sW1qsc8hHqXlK5`
- **Description:** Vercel authentication token for deployments

### 2. VERCEL_ORG_ID
- **Value:** `team_WslMfsR7TXXnilAYqVMbbkr4`
- **Description:** Vercel organization/team ID

### 3. VERCEL_PROJECT_ID
- **Value:** `prj_qAzNeN6x2aAePz2iftQhe3UFA6SC`
- **Description:** Vercel project ID

### 4. EXPO_TOKEN
- **Value:** `s91Cm4kTPkyFgr37ziN7LXUG`
- **Description:** Expo authentication token for mobile builds

## Step-by-Step Instructions

1. **Go to GitHub Secrets:**
   - Visit: https://github.com/rabiuhamza11/Ai-creative-suite/settings/secrets/actions

2. **Add Each Secret:**
   - Click "New repository secret"
   - Enter the secret name (e.g., `VERCEL_TOKEN`)
   - Paste the value
   - Click "Add secret"
   - Repeat for all 4 secrets

3. **Verify Secrets Added:**
   - You should see all 4 secrets listed on the secrets page
   - They will show as dots (●●●●●) for security

## What Happens After Setup

Once all secrets are added:

✅ **Every push to `main` branch will trigger:**
- Automated build and tests
- Deployment to Vercel (web app)
- Build with EAS (mobile app)
- Automatic GitHub sync

✅ **You can monitor deployments at:**
- GitHub Actions: https://github.com/rabiuhamza11/Ai-creative-suite/actions
- Vercel Dashboard: https://vercel.com/dashboard
- Expo Dashboard: https://expo.dev/builds

## Testing the Setup

After adding secrets:

1. Make a small change to your code
2. Commit and push to main:
   ```bash
   git add .
   git commit -m "test: trigger CI/CD"
   git push origin main
   ```

3. Check GitHub Actions to see the deployment in progress:
   - https://github.com/rabiuhamza11/Ai-creative-suite/actions

## Troubleshooting

**If deployment fails:**
1. Check GitHub Actions logs for error details
2. Verify all secrets are added correctly
3. Ensure secret values are copied exactly (no extra spaces)
4. Check Vercel and Expo dashboards for additional info

**If you need to update a secret:**
1. Go to Settings → Secrets
2. Click the secret name
3. Click "Update"
4. Paste the new value
5. Click "Update secret"

## Next Steps

1. ✅ Add all 4 secrets to GitHub
2. ⬜ Test by pushing a commit
3. ⬜ Monitor the deployment in GitHub Actions
4. ⬜ Check Vercel for web app deployment
5. ⬜ Check Expo for mobile app build

Your app will be live on Vercel at: **https://ai-creative-suite.vercel.app**

---

**Questions?** Check the DEPLOYMENT.md file for more details.
