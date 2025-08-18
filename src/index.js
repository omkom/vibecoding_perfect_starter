// VibeCoding Perfect Starter - Main Entry Point

const packageInfo = require('../package.json');
const { createMetaAIAgent } = require('./meta-ai-agent');
const { createAIAgentLeader } = require('./ai-agent-leader');
const { createPromptEngineer } = require('./prompt-engineer');

class VibeCodingStarter {
  constructor() {
    this.name = packageInfo.name;
    this.version = packageInfo.version;
    this.initialized = false;
    this.metaAgent = null;
    this.agentLeader = null;
    this.promptEngineer = null;
  }

  init() {
    this.initialized = true;
    console.log(`🚀 ${this.name} v${this.version} initialized successfully!`);
    console.log('🤖 Ready for AI-assisted development');
    
    // Initialize AI components
    this.metaAgent = createMetaAIAgent();
    this.agentLeader = createAIAgentLeader();
    this.promptEngineer = createPromptEngineer();
    
    console.log('🧠 Meta AI Agent: PhD-level expertise activated');
    console.log('👑 Agent Leader: Crew coordination ready');
    console.log('⚡ Prompt Engineer: Enterprise optimization online');
    
    return this;
  }

  getInfo() {
    return {
      name: this.name,
      version: this.version,
      initialized: this.initialized,
      description: packageInfo.description,
      aiComponents: {
        metaAgent: this.metaAgent?.isReady() || false,
        agentLeader: this.agentLeader?.isReady() || false,
        promptEngineer: !!this.promptEngineer
      }
    };
  }

  getMetaAgent() {
    if (!this.initialized) {
      throw new Error('VibeCoding Starter must be initialized first');
    }
    return this.metaAgent;
  }

  getAgentLeader() {
    if (!this.initialized) {
      throw new Error('VibeCoding Starter must be initialized first');
    }
    return this.agentLeader;
  }

  getPromptEngineer() {
    if (!this.initialized) {
      throw new Error('VibeCoding Starter must be initialized first');
    }
    return this.promptEngineer;
  }

  generateEnterprisePrompt(pattern, variables, context) {
    if (!this.initialized) {
      throw new Error('VibeCoding Starter must be initialized first');
    }
    
    const basePrompt = this.promptEngineer.generatePrompt(pattern, variables);
    const optimized = this.promptEngineer.optimizeForContext(basePrompt.prompt, context);
    
    return {
      ...basePrompt,
      prompt: optimized,
      enterprise: true,
      metaValidation: this.metaAgent.getCorePrompt()
    };
  }

  orchestrateAIProject(projectConfig) {
    if (!this.initialized) {
      throw new Error('VibeCoding Starter must be initialized first');
    }
    
    // Meta AI analysis
    const metaAnalysis = this.metaAgent.analyzeTask(projectConfig.description);
    
    // Agent leader orchestration
    const execution = this.agentLeader.orchestrateProject({
      ...projectConfig,
      complexity: metaAnalysis.complexity
    });
    
    return {
      analysis: metaAnalysis,
      execution,
      ready: true
    };
  }

  isReady() {
    return this.initialized && 
           this.metaAgent?.isReady() && 
           this.agentLeader?.isReady() && 
           !!this.promptEngineer;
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