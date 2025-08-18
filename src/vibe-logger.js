// VibeCoding Perfect Starter - Logger System
// Enterprise-grade logging with clean output for starter pack distribution

const fs = require('fs');
const path = require('path');

class VibeLogger {
  constructor(options = {}) {
    this.logLevel = process.env.VIBE_LOG_LEVEL || options.logLevel || 'info';
    this.enableFile = process.env.VIBE_FILE_LOGGING === 'true' || options.enableFile || false;
    this.logDir = options.logDir || './logs';
    this.component = options.component || 'vibe';
    this.isDevelopment = process.env.NODE_ENV !== 'production';
    this.cleanMode = process.env.VIBE_CLEAN_MODE === 'true' || options.cleanMode || false;
    
    this.levels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3,
      trace: 4
    };
    
    this.colors = {
      error: '\x1b[31m',  // Red
      warn: '\x1b[33m',   // Yellow
      info: '\x1b[36m',   // Cyan
      debug: '\x1b[35m',  // Magenta
      trace: '\x1b[90m',  // Gray
      reset: '\x1b[0m'
    };
    
    this.emojis = {
      error: '🚨',
      warn: '⚠️',
      info: '💡',
      debug: '🔍',
      trace: '👀',
      success: '✅',
      start: '🚀',
      meta: '🧠',
      agent: '🤖',
      workflow: '⚡',
      git: '📝'
    };
    
    this.init();
  }
  
  init() {
    if (this.enableFile && !fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }
  
  shouldLog(level) {
    if (this.cleanMode && level !== 'error') {
      return false;
    }
    return this.levels[level] <= this.levels[this.logLevel];
  }
  
  formatMessage(level, message, context = {}) {
    const timestamp = new Date().toISOString();
    const emoji = this.emojis[context.type] || this.emojis[level];
    const color = this.colors[level];
    const reset = this.colors.reset;
    
    const contextStr = Object.keys(context).length > 0 
      ? ` [${Object.entries(context).map(([k, v]) => `${k}=${v}`).join(' ')}]`
      : '';
    
    const consoleMessage = this.isDevelopment
      ? `${color}${emoji} [${this.component}] ${message}${reset}${contextStr}`
      : `${emoji} ${message}`;
    
    const fileMessage = `${timestamp} [${level.toUpperCase()}] [${this.component}] ${message}${contextStr}`;
    
    return { consoleMessage, fileMessage };
  }
  
  writeToFile(level, message) {
    if (!this.enableFile) return;
    
    const logFile = path.join(this.logDir, `vibe-${new Date().toISOString().split('T')[0]}.log`);
    const { fileMessage } = this.formatMessage(level, message);
    
    fs.appendFileSync(logFile, fileMessage + '\n');
  }
  
  log(level, message, context = {}) {
    if (!this.shouldLog(level)) return;
    
    const { consoleMessage } = this.formatMessage(level, message, context);
    
    if (this.cleanMode) {
      console.log(message);
    } else {
      console.log(consoleMessage);
    }
    
    this.writeToFile(level, message);
  }
  
  error(message, context = {}) {
    this.log('error', message, { ...context, type: 'error' });
  }
  
  warn(message, context = {}) {
    this.log('warn', message, { ...context, type: 'warn' });
  }
  
  info(message, context = {}) {
    this.log('info', message, { ...context, type: 'info' });
  }
  
  debug(message, context = {}) {
    this.log('debug', message, { ...context, type: 'debug' });
  }
  
  trace(message, context = {}) {
    this.log('trace', message, { ...context, type: 'trace' });
  }
  
  success(message, context = {}) {
    this.log('info', message, { ...context, type: 'success' });
  }
  
  start(message, context = {}) {
    this.log('info', message, { ...context, type: 'start' });
  }
  
  meta(message, context = {}) {
    this.log('info', message, { ...context, type: 'meta' });
  }
  
  agent(message, context = {}) {
    this.log('info', message, { ...context, type: 'agent' });
  }
  
  workflow(message, context = {}) {
    this.log('info', message, { ...context, type: 'workflow' });
  }
  
  git(message, context = {}) {
    this.log('info', message, { ...context, type: 'git' });
  }
  
  // Performance timing helpers
  time(label) {
    if (this.cleanMode) return;
    console.time(`⏱️ ${label}`);
  }
  
  timeEnd(label) {
    if (this.cleanMode) return;
    console.timeEnd(`⏱️ ${label}`);
  }
  
  // Group logging for better organization
  group(label) {
    if (this.cleanMode) return;
    console.group(`📁 ${label}`);
  }
  
  groupEnd() {
    if (this.cleanMode) return;
    console.groupEnd();
  }
  
  // Progress indication
  progress(current, total, message = '') {
    if (this.cleanMode) return;
    const percentage = Math.round((current / total) * 100);
    const bar = '█'.repeat(Math.floor(percentage / 5)) + '░'.repeat(20 - Math.floor(percentage / 5));
    console.log(`📊 [${bar}] ${percentage}% ${message}`);
  }
  
  // Clean mode for starter pack distribution
  enableCleanMode() {
    this.cleanMode = true;
  }
  
  disableCleanMode() {
    this.cleanMode = false;
  }
}

// Global logger instances for different components
const createLogger = (component, options = {}) => {
  return new VibeLogger({ component, ...options });
};

// Predefined loggers for main components
const mainLogger = createLogger('main');
const metaLogger = createLogger('meta-ai');
const agentLogger = createLogger('agent-leader');
const promptLogger = createLogger('prompt-engineer');
const workflowLogger = createLogger('workflow');
const gitLogger = createLogger('git');
const cliLogger = createLogger('cli');

module.exports = {
  VibeLogger,
  createLogger,
  mainLogger,
  metaLogger,
  agentLogger,
  promptLogger,
  workflowLogger,
  gitLogger,
  cliLogger
};