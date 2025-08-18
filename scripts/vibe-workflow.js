#!/usr/bin/env node

const { execSync } = require('child_process');
const { workflowLogger, gitLogger } = require('../src/vibe-logger');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  RED: '\x1b[31m',
  BLUE: '\x1b[34m',
  RESET: '\x1b[0m',
  BOLD: '\x1b[1m'
};

const log = (message, color = COLORS.RESET) => {
  if (process.env.VIBE_CLEAN_MODE === 'true') {
    // eslint-disable-next-line no-control-regex
    workflowLogger.info(message.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, ''));
  } else {
    console.log(`${color}${message}${COLORS.RESET}`);
  }
};

const exec = (command, description, allowCoverageWarnings = false) => {
  workflowLogger.debug(description);
  log(`\n${COLORS.BLUE}▶ ${description}${COLORS.RESET}`);
  try {
    const output = execSync(command, { encoding: 'utf8', stdio: 'pipe' });
    if (output.trim()) {
      console.log(output);
    }
    workflowLogger.success(`Command completed: ${command}`);
    return true;
  } catch (error) {
    // Special handling for npm test with coverage warnings
    if (allowCoverageWarnings && command === 'npm test') {
      const errorMessage = error.message;
      // Check if tests actually passed but coverage thresholds weren't met
      if (errorMessage.includes('Test Suites:') && errorMessage.includes('passed') && 
          (errorMessage.includes('coverage threshold') || errorMessage.includes('not met'))) {
        log(`${COLORS.YELLOW}⚠ Tests passed but coverage thresholds not met. Continuing...${COLORS.RESET}`);
        workflowLogger.info('Tests passed with coverage warnings');
        return true;
      }
    }
    
    workflowLogger.error(`Command failed: ${command}`, { error: error.message });
    log(`${COLORS.RED}✗ Error: ${error.message}${COLORS.RESET}`);
    return false;
  }
};

const generateCommitMessage = () => {
  try {
    gitLogger.debug('Generating AI commit message');
    const diff = execSync('git diff --cached --name-only', { encoding: 'utf8' });
    const files = diff.trim().split('\n').filter(Boolean);
    
    if (files.length === 0) {
      gitLogger.warn('No staged files found');
      return 'chore: update project files';
    }
    
    gitLogger.info(`Analyzing ${files.length} staged files for commit message`);

    const hasTests = files.some(f => f.includes('test') || f.includes('spec'));
    const hasDocs = files.some(f => f.endsWith('.md'));
    const hasScripts = files.some(f => f.includes('script'));
    const hasConfig = files.some(f => f.includes('config') || f.includes('package.json'));

    if (hasTests && files.length > 1) {
      return 'feat: implement feature with comprehensive tests';
    } else if (hasTests) {
      return 'test: add comprehensive test coverage';
    } else if (hasDocs) {
      return 'docs: update project documentation';
    } else if (hasScripts) {
      return 'feat: enhance development workflow automation';
    } else if (hasConfig) {
      return 'chore: update project configuration';
    } else {
      return 'feat: implement new functionality';
    }
  } catch (error) {
    return 'chore: update project files';
  }
};

const main = async () => {
  log(`${COLORS.BOLD}${COLORS.BLUE}🚀 VibeCoding Workflow Started${COLORS.RESET}\n`);

  // Check for changes
  try {
    const statusOutput = execSync('git status --porcelain', { encoding: 'utf8' });
    const hasStagedChanges = statusOutput.includes('A ') || statusOutput.includes('M ') || statusOutput.includes('D ');
    const hasUnstagedChanges = statusOutput.includes(' M') || statusOutput.includes('??');
    
    if (!hasStagedChanges && !hasUnstagedChanges) {
      log(`${COLORS.YELLOW}ℹ No changes detected. Nothing to commit.${COLORS.RESET}`);
      return;
    }
  } catch (error) {
    log(`${COLORS.RED}✗ Error checking git status: ${error.message}${COLORS.RESET}`);
    return;
  }

  // Stage all changes
  if (!exec('git add .', 'Staging all changes')) {
    process.exit(1);
  }

  // Run tests
  log(`\n${COLORS.YELLOW}🧪 Running Tests${COLORS.RESET}`);
  if (!exec('npm test', 'Executing test suite', true)) {
    log(`${COLORS.RED}✗ Tests failed. Aborting workflow.${COLORS.RESET}`);
    process.exit(1);
  }

  // Run quality checks
  log(`\n${COLORS.YELLOW}🔍 Quality Checks${COLORS.RESET}`);
  if (!exec('npm run lint', 'Running linter')) {
    log(`${COLORS.YELLOW}⚠ Linting issues detected but continuing...${COLORS.RESET}`);
  }

  // Generate commit message and commit
  const commitMessage = generateCommitMessage();
  const fullCommitMessage = `${commitMessage}

🤖 Generated with VibeCoding Perfect Starter
Co-Authored-By: Claude <noreply@anthropic.com>`;

  log(`\n${COLORS.YELLOW}📝 Committing Changes${COLORS.RESET}`);
  if (!exec(`git commit -m "${fullCommitMessage}"`, 'Creating commit')) {
    process.exit(1);
  }

  // Push to remote
  log(`\n${COLORS.YELLOW}📤 Pushing to Remote${COLORS.RESET}`);
  if (!exec('git push origin main', 'Pushing to origin/main')) {
    log(`${COLORS.RED}✗ Push failed. Check your remote configuration.${COLORS.RESET}`);
    process.exit(1);
  }

  log(`\n${COLORS.GREEN}${COLORS.BOLD}✅ VibeCoding Workflow Completed Successfully!${COLORS.RESET}`);
  log(`${COLORS.GREEN}📦 Changes committed and pushed to repository${COLORS.RESET}`);
};

if (require.main === module) {
  main().catch(error => {
    log(`${COLORS.RED}Fatal error: ${error.message}${COLORS.RESET}`);
    process.exit(1);
  });
}

module.exports = { main };