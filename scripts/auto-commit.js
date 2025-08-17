#!/usr/bin/env node

const { execSync } = require('child_process');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  RED: '\x1b[31m',
  BLUE: '\x1b[34m',
  RESET: '\x1b[0m'
};

const log = (message, color = COLORS.RESET) => {
  console.log(`${color}${message}${COLORS.RESET}`);
};

const generateIntelligentCommitMessage = () => {
  try {
    const statusOutput = execSync('git status --porcelain', { encoding: 'utf8' });
    const diffOutput = execSync('git diff --cached --name-only', { encoding: 'utf8' });
    
    const files = diffOutput.trim().split('\n').filter(Boolean);
    
    if (files.length === 0) {
      return 'chore: routine maintenance';
    }

    // Analyze file types and changes
    const analysis = {
      tests: files.filter(f => f.includes('test') || f.includes('spec') || f.includes('__tests__')),
      docs: files.filter(f => f.endsWith('.md') || f.includes('README')),
      config: files.filter(f => f.includes('package.json') || f.includes('config') || f.includes('.json')),
      scripts: files.filter(f => f.includes('script') || f.includes('bin/')),
      source: files.filter(f => f.endsWith('.js') || f.endsWith('.ts') || f.endsWith('.py')),
      styles: files.filter(f => f.endsWith('.css') || f.endsWith('.scss') || f.endsWith('.less'))
    };

    // Generate contextual commit message
    if (analysis.tests.length > 0 && analysis.source.length > 0) {
      return 'feat: implement new functionality with comprehensive tests';
    } else if (analysis.tests.length > 0) {
      return 'test: enhance test coverage and reliability';
    } else if (analysis.docs.length > 0 && files.length === analysis.docs.length) {
      return 'docs: improve project documentation';
    } else if (analysis.config.length > 0) {
      return 'chore: update project configuration';
    } else if (analysis.scripts.length > 0) {
      return 'feat: enhance development automation';
    } else if (analysis.source.length > 0) {
      return 'feat: implement new functionality';
    } else if (analysis.styles.length > 0) {
      return 'style: improve visual design';
    } else {
      return 'chore: update project files';
    }
  } catch (error) {
    return 'chore: automated commit';
  }
};

const main = () => {
  log(`${COLORS.BLUE}🤖 Auto-Commit Workflow${COLORS.RESET}`);

  try {
    // Check if there are any changes
    const hasChanges = execSync('git status --porcelain', { encoding: 'utf8' }).trim();
    
    if (!hasChanges) {
      log(`${COLORS.YELLOW}ℹ No changes to commit${COLORS.RESET}`);
      return;
    }

    // Add all changes
    execSync('git add .', { stdio: 'inherit' });
    log(`${COLORS.GREEN}✓ Staged all changes${COLORS.RESET}`);

    // Generate intelligent commit message
    const commitMessage = generateIntelligentCommitMessage();
    const fullMessage = `${commitMessage}

🤖 Generated with VibeCoding Perfect Starter
Co-Authored-By: Claude <noreply@anthropic.com>`;

    // Commit changes
    execSync(`git commit -m "${fullMessage}"`, { stdio: 'inherit' });
    log(`${COLORS.GREEN}✓ Committed: ${commitMessage}${COLORS.RESET}`);

    log(`${COLORS.GREEN}🎉 Auto-commit completed successfully!${COLORS.RESET}`);
  } catch (error) {
    log(`${COLORS.RED}✗ Auto-commit failed: ${error.message}${COLORS.RESET}`);
    process.exit(1);
  }
};

if (require.main === module) {
  main();
}

module.exports = { main, generateIntelligentCommitMessage };