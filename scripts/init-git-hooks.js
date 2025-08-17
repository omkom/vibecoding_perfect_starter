#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  BLUE: '\x1b[34m',
  RESET: '\x1b[0m'
};

const log = (message, color = COLORS.RESET) => {
  console.log(`${color}${message}${COLORS.RESET}`);
};

const createPreCommitHook = () => {
  const hookContent = `#!/bin/sh
# VibeCoding Perfect Starter - Pre-commit Hook

echo "🔍 Running pre-commit checks..."

# Run tests
echo "🧪 Running tests..."
npm test
if [ $? -ne 0 ]; then
  echo "❌ Tests failed. Commit aborted."
  exit 1
fi

# Run linting
echo "🔧 Running linter..."
npm run lint
if [ $? -ne 0 ]; then
  echo "⚠️  Linting issues found but allowing commit..."
fi

# Check for secrets (basic check)
echo "🔒 Checking for potential secrets..."
if git diff --cached --name-only | xargs grep -l "password\|secret\|key\|token" 2>/dev/null; then
  echo "⚠️  Potential secrets detected. Please review your changes."
fi

echo "✅ Pre-commit checks completed successfully!"
exit 0
`;

  const hooksDir = '.git/hooks';
  const hookPath = path.join(hooksDir, 'pre-commit');
  
  if (!fs.existsSync(hooksDir)) {
    log('Git hooks directory not found. Make sure you\'re in a git repository.', COLORS.YELLOW);
    return false;
  }
  
  fs.writeFileSync(hookPath, hookContent);
  fs.chmodSync(hookPath, '755');
  
  return true;
};

const createPrePushHook = () => {
  const hookContent = `#!/bin/sh
# VibeCoding Perfect Starter - Pre-push Hook

echo "🚀 Running pre-push checks..."

# Final quality check
echo "🔍 Final quality check..."
npm run quality
if [ $? -ne 0 ]; then
  echo "❌ Quality checks failed. Push aborted."
  exit 1
fi

echo "✅ Pre-push checks completed successfully!"
exit 0
`;

  const hookPath = path.join('.git/hooks', 'pre-push');
  fs.writeFileSync(hookPath, hookContent);
  fs.chmodSync(hookPath, '755');
  
  return true;
};

const main = () => {
  log(`${COLORS.BLUE}🪝 Initializing Git Hooks${COLORS.RESET}\n`);
  
  try {
    if (createPreCommitHook()) {
      log(`✅ Pre-commit hook installed`, COLORS.GREEN);
    }
    
    if (createPrePushHook()) {
      log(`✅ Pre-push hook installed`, COLORS.GREEN);
    }
    
    log(`\n${COLORS.GREEN}🎉 Git hooks initialized successfully!${COLORS.RESET}`);
    log(`${COLORS.BLUE}💡 Your repository now has automated quality checks${COLORS.RESET}`);
    
  } catch (error) {
    log(`❌ Failed to initialize git hooks: ${error.message}`, COLORS.RED);
    process.exit(1);
  }
};

if (require.main === module) {
  main();
}

module.exports = { main };