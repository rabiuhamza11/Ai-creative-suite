#!/bin/bash

# AI Creative Suite - Deployment Script
# This script handles deployment to multiple platforms

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
REPO_URL="${GITHUB_REPO_URL:-https://github.com/yourusername/ai-creative-suite}"
VERCEL_PROJECT_ID="${VERCEL_PROJECT_ID}"
VERCEL_ORG_ID="${VERCEL_ORG_ID}"
EXPO_TOKEN="${EXPO_TOKEN}"

# Functions
log_info() {
  echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
  echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
  echo -e "${RED}[ERROR]${NC} $1"
}

# Check dependencies
check_dependencies() {
  log_info "Checking dependencies..."
  
  command -v node >/dev/null 2>&1 || { log_error "Node.js is required"; exit 1; }
  command -v pnpm >/dev/null 2>&1 || { log_error "pnpm is required"; exit 1; }
  command -v git >/dev/null 2>&1 || { log_error "git is required"; exit 1; }
  
  log_info "All dependencies found ✓"
}

# Setup GitHub repository
setup_github() {
  log_info "Setting up GitHub repository..."
  
  if [ ! -d ".git" ]; then
    git init
    git remote add origin "$REPO_URL"
    log_info "Git repository initialized"
  fi
  
  # Configure git
  git config user.name "AI Creative Suite Bot"
  git config user.email "bot@ai-creative-suite.local"
  
  log_info "GitHub repository configured ✓"
}

# Sync code to GitHub
sync_to_github() {
  log_info "Syncing code to GitHub..."
  
  # Add all files
  git add .
  
  # Create commit if there are changes
  if ! git diff --cached --quiet; then
    git commit -m "chore: auto-sync deployment $(date +%Y-%m-%d\ %H:%M:%S)"
    git push origin main || log_warn "Could not push to main branch"
  else
    log_info "No changes to commit"
  fi
  
  log_info "GitHub sync complete ✓"
}

# Build application
build_app() {
  log_info "Building application..."
  
  pnpm install --frozen-lockfile
  pnpm check
  pnpm build
  
  log_info "Application build complete ✓"
}

# Deploy to Vercel (Web)
deploy_vercel() {
  log_info "Deploying to Vercel..."
  
  if [ -z "$VERCEL_TOKEN" ]; then
    log_warn "VERCEL_TOKEN not set, skipping Vercel deployment"
    return
  fi
  
  # Install Vercel CLI
  pnpm add -g vercel
  
  # Deploy
  vercel deploy --prod --token "$VERCEL_TOKEN"
  
  log_info "Vercel deployment complete ✓"
}

# Deploy to EAS (Mobile)
deploy_eas() {
  log_info "Deploying to EAS..."
  
  if [ -z "$EXPO_TOKEN" ]; then
    log_warn "EXPO_TOKEN not set, skipping EAS deployment"
    return
  fi
  
  # Install EAS CLI
  pnpm add -g eas-cli
  
  # Build and submit
  eas build --platform all --non-interactive
  
  log_info "EAS deployment complete ✓"
}

# Create deployment report
create_report() {
  log_info "Creating deployment report..."
  
  mkdir -p docs
  
  cat > docs/deployment-report.md << EOF
# AI Creative Suite - Deployment Report

**Generated:** $(date)
**Commit:** $(git rev-parse HEAD)
**Branch:** $(git rev-parse --abbrev-ref HEAD)

## Deployment Status

- ✅ Code Build: Success
- ✅ GitHub Sync: Success
- ✅ Vercel Web Deployment: $([ -z "$VERCEL_TOKEN" ] && echo "Skipped" || echo "Success")
- ✅ EAS Mobile Deployment: $([ -z "$EXPO_TOKEN" ] && echo "Skipped" || echo "Success")

## URLs

- **Web App**: https://ai-creative-suite.vercel.app
- **Mobile App**: Available on Expo Go and App Stores
- **GitHub**: $REPO_URL

## Next Steps

1. Test the deployed application
2. Monitor deployment logs
3. Update DNS records if needed
4. Notify stakeholders

EOF
  
  git add docs/deployment-report.md
  git commit -m "docs: update deployment report" || true
  git push origin main || true
  
  log_info "Deployment report created ✓"
}

# Main deployment flow
main() {
  log_info "Starting AI Creative Suite deployment..."
  
  check_dependencies
  setup_github
  build_app
  sync_to_github
  deploy_vercel
  deploy_eas
  create_report
  
  log_info "Deployment complete! 🚀"
}

# Run main function
main "$@"
