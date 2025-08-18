# 🔗 GitHub Integration Setup Guide

Complete guide for setting up GitHub integration with VibeCoding Perfect Starter.

## 🚀 Initial Repository Setup

### 1. Create GitHub Repository

```bash
# Create new repository on GitHub
gh repo create your-username/your-project-name --public --clone

# Or for private repository
gh repo create your-username/your-project-name --private --clone
```

### 2. Configure Repository Settings

```bash
# Enable Actions
gh api repos/:owner/:repo --method PATCH --field has_actions=true

# Set up branch protection
gh api repos/:owner/:repo/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["quality-gates","ai-system-validation"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1}'
```

## 🔐 SSH Key Setup

### 1. Generate SSH Key (if needed)

```bash
ssh-keygen -t ed25519 -C "your-email@example.com"
```

### 2. Add SSH Key to GitHub

```bash
# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub via web interface or CLI
gh ssh-key add ~/.ssh/id_ed25519.pub --title "VibeCoding Development"
```

### 3. Test SSH Connection

```bash
ssh -T git@github.com
```

## ⚙️ Repository Secrets Configuration

Set up required secrets for GitHub Actions:

```bash
# GitHub token (automatically available)
# No action needed for GITHUB_TOKEN

# Optional: Codecov token
gh secret set CODECOV_TOKEN --body "your_codecov_token"

# Optional: Slack webhook for notifications
gh secret set SLACK_WEBHOOK --body "your_slack_webhook_url"
```

## 🔄 Workflow Configuration

### 1. Enable GitHub Actions

The repository includes pre-configured workflows:
- `vibe-ci.yml` - Main CI/CD pipeline
- `ai-agent-tests.yml` - AI system validation

### 2. Workflow Permissions

Ensure workflows have necessary permissions:

```bash
# Set workflow permissions
gh api repos/:owner/:repo --method PATCH \
  --field allow_auto_merge=true \
  --field allow_merge_commit=true \
  --field allow_squash_merge=true
```

## 🧪 Testing GitHub Integration

### 1. Test Local Git Configuration

```bash
# Verify git configuration
git config --list | grep user
git remote -v

# Test pushing
git add README.md
git commit -m "test: verify GitHub integration"
git push origin main
```

### 2. Verify GitHub Actions

```bash
# Check workflow runs
gh run list

# View specific run details
gh run view <run-id>
```

### 3. Test Complete VibeCoding Workflow

```bash
# Full workflow test
npm run vibe

# This will:
# 1. Stage all changes
# 2. Generate AI commit message
# 3. Run tests
# 4. Push on success
```

## 🔍 Troubleshooting

### Common Issues

1. **Permission Denied (SSH)**
   ```bash
   # Verify SSH key is added
   ssh -T git@github.com
   
   # Check SSH agent
   ssh-add -l
   ```

2. **Workflow Failures**
   ```bash
   # Check workflow logs
   gh run view --log
   
   # Re-run failed workflows
   gh run rerun <run-id>
   ```

3. **Authentication Issues**
   ```bash
   # Re-authenticate CLI
   gh auth login
   
   # Verify token permissions
   gh auth status
   ```

## 📋 Complete Integration Checklist

- [ ] GitHub repository created
- [ ] SSH keys configured and tested
- [ ] Repository secrets configured
- [ ] Branch protection rules enabled
- [ ] GitHub Actions workflows running
- [ ] VibeCoding workflow tested end-to-end
- [ ] Team access configured (if applicable)
- [ ] Documentation updated

## 🚀 Next Steps

After completing setup:

1. **Clone and Start Development**
   ```bash
   git clone git@github.com:your-username/your-project-name.git
   cd your-project-name
   npm install
   npm run setup
   ```

2. **Begin VibeCoding**
   ```bash
   # Start AI-assisted development
   npm run vibe
   ```

3. **Team Onboarding**
   - Share repository access
   - Document project-specific workflows
   - Set up team communication channels

---

🤖 **AI-Enhanced Development**: This setup enables seamless AI-assisted development with automated quality assurance and deployment workflows.