#!/bin/bash

# GitHub Push Script for AI Creative Suite
# This script pushes your code to GitHub with proper authentication

set -e

# Configuration - Update these with your values
GITHUB_USERNAME="${GITHUB_USERNAME:-rabiuhamza11}"
GITHUB_TOKEN="${GITHUB_TOKEN:-your-token-here}"
REPO_NAME="ai-creative-suite"
REPO_URL="https://${GITHUB_TOKEN}@github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}🚀 AI Creative Suite - GitHub Push Script${NC}"
echo "=========================================="

# Check if token is set
if [ "$GITHUB_TOKEN" = "your-token-here" ]; then
    echo -e "${RED}Error: Please set GITHUB_TOKEN environment variable${NC}"
    echo "Usage: GITHUB_TOKEN=your_token ./scripts/push-to-github.sh"
    exit 1
fi

# Step 1: Configure git
echo -e "\n${GREEN}Step 1: Configuring git...${NC}"
git config --global user.name "${GITHUB_USERNAME}"
git config --global user.email "${GITHUB_USERNAME}@github.com"
echo "✓ Git configured"

# Step 2: Update remote
echo -e "\n${GREEN}Step 2: Setting up GitHub remote...${NC}"
git remote remove origin 2>/dev/null || true
git remote add origin "${REPO_URL}"
echo "✓ Remote configured"

# Step 3: Verify connection
echo -e "\n${GREEN}Step 3: Verifying GitHub connection...${NC}"
if git ls-remote origin HEAD > /dev/null 2>&1; then
    echo "✓ GitHub connection verified"
else
    echo -e "${RED}✗ Could not connect to GitHub${NC}"
    echo "Please verify:"
    echo "  1. GitHub token is valid"
    echo "  2. Repository exists at: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    exit 1
fi

# Step 4: Push code
echo -e "\n${GREEN}Step 4: Pushing code to GitHub...${NC}"
git push -u origin main --force
echo "✓ Code pushed successfully"

# Step 5: Verify push
echo -e "\n${GREEN}Step 5: Verifying push...${NC}"
if git ls-remote origin main | grep -q main; then
    echo "✓ Push verified"
else
    echo -e "${RED}✗ Push verification failed${NC}"
    exit 1
fi

echo -e "\n${GREEN}✅ Success! Your code is now on GitHub${NC}"
echo "Repository: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
echo ""
echo "Next steps:"
echo "1. Visit: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}/settings/secrets/actions"
echo "2. Add GitHub secrets for CI/CD (see GITHUB-SECRETS-SETUP.md)"
echo ""
echo "3. Commits to main will trigger automatic deployments!"
