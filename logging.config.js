// VibeCoding Perfect Starter - Logging Configuration
// Clean, professional logging setup for distribution

module.exports = {
  // Clean mode for starter pack - minimal console output
  cleanMode: process.env.VIBE_CLEAN_MODE === 'true',
  
  // Log levels: error, warn, info, debug, trace
  logLevel: process.env.VIBE_LOG_LEVEL || 'info',
  
  // File logging (disabled by default for clean distribution)
  fileLogging: process.env.VIBE_FILE_LOGGING === 'true',
  
  // Component-specific configurations
  components: {
    'meta-ai': {
      level: 'info',
      prefix: '🧠',
      cleanMode: true
    },
    'agent-leader': {
      level: 'info', 
      prefix: '👑',
      cleanMode: true
    },
    'prompt-engineer': {
      level: 'info',
      prefix: '⚡',
      cleanMode: true
    },
    'workflow': {
      level: 'info',
      prefix: '🔄',
      cleanMode: true
    },
    'git': {
      level: 'info',
      prefix: '📝',
      cleanMode: true
    },
    'cli': {
      level: 'info',
      prefix: '💻',
      cleanMode: true
    }
  },
  
  // Performance monitoring
  performance: {
    enabled: process.env.NODE_ENV === 'development',
    threshold: 1000 // ms
  },
  
  // Error handling
  errorReporting: {
    enabled: true,
    includeStack: process.env.NODE_ENV === 'development'
  }
};