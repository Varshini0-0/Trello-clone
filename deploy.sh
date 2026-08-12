#!/bin/bash
# Trello Clone Deployment Script

echo "🚀 Starting Trello Clone Deployment..."
echo ""

# Set git configuration
git config --global user.email "varshinithammaia@gmail.com"
git config --global user.name "Varshini0-0"

echo "✅ Git configured"
echo ""
echo "⚠️  NEXT STEP - GitHub Token Required:"
echo "1. Go to https://github.com/settings/tokens"
echo "2. Click 'Generate new token' → 'Generate new token (classic)'"
echo "3. Name: trello-deployment"
echo "4. Check box: ☑️ repo (all sub-options)"
echo "5. Click 'Generate token' and COPY it"
echo ""
echo "6. Paste your token below when prompted:"
read -p "Enter your GitHub token: " GITHUB_TOKEN

echo ""
echo "Pushing code to GitHub..."

# Remove old remote if exists
git remote remove origin 2>/dev/null

# Add new remote with token
git remote add origin https://${GITHUB_TOKEN}@github.com/Varshini0-0/trello-clone.git

# Set main branch and push
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
  echo "✅ Code pushed to GitHub successfully!"
  echo ""
  echo "🎉 Next Steps:"
  echo "1. Go to https://vercel.com/new"
  echo "2. Click 'Import Git Repository'"
  echo "3. Enter: https://github.com/Varshini0-0/trello-clone"
  echo "4. Add these Environment Variables:"
  echo ""
  echo "   Variable 1:"
  echo "   Name: VITE_SUPABASE_URL"
  echo "   Value: https://vqdrsbpwkgdcchznlnlq.supabase.co/rest/v1/"
  echo ""
  echo "   Variable 2:"
  echo "   Name: VITE_SUPABASE_ANON_KEY"
  echo "   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxZHJzYnB3a2dkY2Noem5sbmxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY1MTE2NzQsImV4cCI6MjEwMjA4NzY3NH0.c531Phb_WcgmYfDJ1HAOUgQFgTeWuRpibuQQr7Rmqng"
  echo ""
  echo "5. Click 'Deploy'"
  echo "6. Wait 2-3 minutes for deployment"
  echo "7. Your app will be live! 🎉"
else
  echo "❌ Push failed. Check your token and try again."
fi
