// VibeCoding Perfect Starter Configuration

module.exports = {
  // Project metadata
  project: {
    name: 'vibecoding-perfect-starter',
    type: 'boilerplate',
    aiOptimized: true
  },

  // Automated workflow settings
  workflow: {
    autoCommit: true,
    autoPush: true,
    requireTests: true,
    requireQuality: true,
    generateTests: true
  },

  // Git configuration
  git: {
    conventionalCommits: true,
    aiAttribution: true,
    branchProtection: ['main', 'master'],
    autoSquash: false
  },

  // Testing configuration
  testing: {
    framework: 'jest',
    coverage: {
      threshold: 80,
      enforceOnBuild: true
    },
    autoGenerate: true,
    watchMode: false
  },

  // Quality checks
  quality: {
    linting: true,
    formatting: true,
    typeChecking: false, // Set to true if using TypeScript
    securityScan: true
  },

  // AI Assistant settings
  ai: {
    claude: {
      enabled: true,
      contextFiles: ['CLAUDE.md', 'README.md'],
      codeStyle: 'enterprise',
      testGeneration: true
    },
    futureAssistants: {
      enabled: true,
      compatibility: true
    }
  },

  // Development settings
  development: {
    hotReload: false,
    debugMode: false,
    verbose: true
  },

  // Deployment settings
  deployment: {
    target: 'production',
    preDeploy: ['quality', 'test'],
    postDeploy: ['push']
  }
};