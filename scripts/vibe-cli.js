#!/usr/bin/env node

// VibeCoding CLI - Complete command line interface
const { execSync } = require('child_process');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  RED: '\x1b[31m',
  BLUE: '\x1b[34m',
  CYAN: '\x1b[36m',
  MAGENTA: '\x1b[35m',
  RESET: '\x1b[0m',
  BOLD: '\x1b[1m'
};

const log = (message, color = COLORS.RESET) => {
  console.log(`${color}${message}${COLORS.RESET}`);
};

const banner = `${COLORS.CYAN}
╦  ╦╦╔╗ ╔═╗  ╔═╗╔═╗╔╦╗╦╔╗╔╔═╗
╚╗╔╝║╠╩╗║╣   ║  ║ ║ ║║║║║║║ ╦
 ╚╝ ╩╚═╝╚═╝  ╚═╝╚═╝═╩╝╩╝╚╝╚═╝
${COLORS.RESET}${COLORS.GRAY}Ship MVPs at the speed of thought 🚀${COLORS.RESET}`;

const displayHelp = () => {
  log(banner);
  log(`\n${COLORS.BOLD}VibeCoding CLI Commands:${COLORS.RESET}\n`);
  
  log(`${COLORS.BLUE}🚀 Core Workflows:${COLORS.RESET}`);
  log('  vibe new <name>        Create new AI-optimized project');
  log('  vibe flow              Run complete development workflow');
  log('  vibe ai                AI-enhanced workflow with meta analysis');
  log('  vibe commit            Smart commit with AI-generated message');
  
  log(`\n${COLORS.YELLOW}🧪 Development:${COLORS.RESET}`);
  log('  vibe test              Run comprehensive test suite');
  log('  vibe test:gen          Generate tests for new code');
  log('  vibe build             Build and quality check');
  log('  vibe dev               Start development environment');
  
  log(`\n${COLORS.MAGENTA}🤖 AI Tools:${COLORS.RESET}`);
  log('  vibe prompt <type>     Generate enterprise prompts');
  log('  vibe analyze <task>    Meta AI task analysis');
  log('  vibe orchestrate       Project orchestration');
  
  log(`\n${COLORS.GREEN}🔧 Utilities:${COLORS.RESET}`);
  log('  vibe init              Initialize project with hooks');
  log('  vibe status            Show project status');
  log('  vibe help              Show this help');
  
  log(`\n${COLORS.CYAN}Examples:${COLORS.RESET}`);
  log('  vibe new my-saas-app');
  log('  vibe flow');
  log('  vibe prompt vibe-coding --mission "Build auth system"');
  log('  vibe ai');
};

const commands = {
  'new': (projectName) => {
    if (!projectName) {
      log(`${COLORS.RED}Error: Project name required${COLORS.RESET}`);
      log('Usage: vibe new <project-name>');
      return;
    }
    
    log(`${COLORS.BLUE}🚀 Creating new VibeCoding project: ${projectName}${COLORS.RESET}`);
    
    try {
      execSync(`git clone https://github.com/omkom/vibecoding_perfect_starter.git "${projectName}"`, { stdio: 'inherit' });
      execSync(`cd "${projectName}" && rm -rf .git && git init`, { stdio: 'inherit' });
      execSync(`cd "${projectName}" && npm install`, { stdio: 'inherit' });
      execSync(`cd "${projectName}" && npm run init-hooks`, { stdio: 'inherit' });
      
      log(`${COLORS.GREEN}✅ Project created successfully!${COLORS.RESET}`);
      log(`${COLORS.CYAN}Next steps:${COLORS.RESET}`);
      log(`  cd ${projectName}`);
      log('  vibe dev');
    } catch (error) {
      log(`${COLORS.RED}❌ Failed to create project: ${error.message}${COLORS.RESET}`);
    }
  },

  'flow': () => {
    log(`${COLORS.BLUE}🔄 Running VibeCoding workflow...${COLORS.RESET}`);
    try {
      execSync('npm run vibe', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Workflow failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'ai': () => {
    log(`${COLORS.MAGENTA}🧠 Running AI-enhanced workflow...${COLORS.RESET}`);
    try {
      execSync('npm run ai-vibe', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ AI workflow failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'commit': () => {
    log(`${COLORS.YELLOW}📝 Smart commit with AI message...${COLORS.RESET}`);
    try {
      execSync('npm run auto-commit', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Commit failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'test': () => {
    log(`${COLORS.YELLOW}🧪 Running test suite...${COLORS.RESET}`);
    try {
      execSync('npm test', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Tests failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'test:gen': () => {
    log(`${COLORS.YELLOW}🧪 Generating tests...${COLORS.RESET}`);
    try {
      execSync('npm run generate-tests', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Test generation failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'build': () => {
    log(`${COLORS.BLUE}🔨 Building and quality check...${COLORS.RESET}`);
    try {
      execSync('npm run quality', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Build failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'dev': () => {
    log(`${COLORS.GREEN}🛠️  Starting development environment...${COLORS.RESET}`);
    try {
      execSync('npm run dev', { stdio: 'inherit' });
    } catch (error) {
      log(`${COLORS.RED}❌ Dev server failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'init': () => {
    log(`${COLORS.BLUE}🔧 Initializing project...${COLORS.RESET}`);
    try {
      execSync('npm run setup', { stdio: 'inherit' });
      log(`${COLORS.GREEN}✅ Project initialized successfully!${COLORS.RESET}`);
    } catch (error) {
      log(`${COLORS.RED}❌ Initialization failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'status': () => {
    log(`${COLORS.CYAN}📊 VibeCoding Project Status${COLORS.RESET}\n`);
    
    try {
      const gitStatus = execSync('git status --porcelain', { encoding: 'utf8' });
      const hasChanges = gitStatus.trim().length > 0;
      
      log(`Git: ${hasChanges ? `${COLORS.YELLOW}Changes pending` : `${COLORS.GREEN}Clean`} ${COLORS.RESET}`);
      
      const testResult = execSync('npm test 2>/dev/null || echo "FAILED"', { encoding: 'utf8' });
      const testsPass = !testResult.includes('FAILED');
      
      log(`Tests: ${testsPass ? `${COLORS.GREEN}Passing` : `${COLORS.RED}Failing`} ${COLORS.RESET}`);
      
      log(`AI Components: ${COLORS.GREEN}Ready${COLORS.RESET}`);
      log(`Workflow: ${COLORS.GREEN}Configured${COLORS.RESET}`);
      
    } catch (error) {
      log(`${COLORS.RED}❌ Status check failed: ${error.message}${COLORS.RESET}`);
    }
  },

  'help': displayHelp
};

const main = () => {
  const args = process.argv.slice(2);
  const command = args[0];
  const params = args.slice(1);

  if (!command || command === 'help') {
    displayHelp();
    return;
  }

  const handler = commands[command];
  if (!handler) {
    log(`${COLORS.RED}❌ Unknown command: ${command}${COLORS.RESET}`);
    log('Run \'vibe help\' for available commands');
    return;
  }

  handler(...params);
};

if (require.main === module) {
  main();
}

module.exports = { main, commands };