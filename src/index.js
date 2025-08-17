// VibeCoding Perfect Starter - Main Entry Point

const packageInfo = require('../package.json');

class VibeCodingStarter {
  constructor() {
    this.name = packageInfo.name;
    this.version = packageInfo.version;
    this.initialized = false;
  }

  init() {
    this.initialized = true;
    console.log(`🚀 ${this.name} v${this.version} initialized successfully!`);
    console.log('🤖 Ready for AI-assisted development');
    return this;
  }

  getInfo() {
    return {
      name: this.name,
      version: this.version,
      initialized: this.initialized,
      description: packageInfo.description
    };
  }

  isReady() {
    return this.initialized;
  }
}

const createStarter = () => {
  return new VibeCodingStarter().init();
};

module.exports = {
  VibeCodingStarter,
  createStarter
};

// Auto-initialize if run directly
if (require.main === module) {
  createStarter();
}