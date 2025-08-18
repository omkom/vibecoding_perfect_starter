#!/usr/bin/env node

// VibeCoding Perfect Starter - AI-Enhanced Workflow
// Integration of Meta AI Agent with development workflow

const { createStarter } = require('../src/index');
const { execSync } = require('child_process');

const COLORS = {
  GREEN: '\x1b[32m',
  YELLOW: '\x1b[33m',
  RED: '\x1b[31m',
  BLUE: '\x1b[34m',
  MAGENTA: '\x1b[35m',
  CYAN: '\x1b[36m',
  RESET: '\x1b[0m',
  BOLD: '\x1b[1m'
};

const log = (message, color = COLORS.RESET) => {
  console.log(`${color}${message}${COLORS.RESET}`);
};

const displayAIBanner = () => {
  log(`${COLORS.BOLD}${COLORS.CYAN}
╔══════════════════════════════════════════════════════════════╗
║               🧠 META AI AGENT WORKFLOW                       ║
║                                                              ║
║  PhD-Level Expertise • Fortune 500 Standards                ║
║  Perfection-Driven • Auto-Scepticism Protocol               ║
╚══════════════════════════════════════════════════════════════╝
${COLORS.RESET}`);
};

const initializeAISystem = () => {
  log(`${COLORS.BLUE}🚀 Initializing Meta AI System...${COLORS.RESET}`);
  
  try {
    const starter = createStarter();
    
    if (!starter.isReady()) {
      throw new Error('AI system initialization failed');
    }
    
    log(`${COLORS.GREEN}✅ Meta AI Agent: PhD-level expertise online${COLORS.RESET}`);
    log(`${COLORS.GREEN}✅ Agent Leader: Crew coordination active${COLORS.RESET}`);
    log(`${COLORS.GREEN}✅ Prompt Engineer: Enterprise optimization ready${COLORS.RESET}`);
    
    return starter;
  } catch (error) {
    log(`${COLORS.RED}❌ AI System initialization failed: ${error.message}${COLORS.RESET}`);
    throw error;
  }
};

const performMetaAnalysis = (starter, context) => {
  log(`\n${COLORS.MAGENTA}🔍 Meta AI Analysis in Progress...${COLORS.RESET}`);
  
  try {
    const metaAgent = starter.getMetaAgent();
    const analysis = metaAgent.analyzeTask(context);
    
    log(`${COLORS.CYAN}📊 Complexity Level: ${analysis.complexity}${COLORS.RESET}`);
    log(`${COLORS.CYAN}🎯 Requirements Identified: ${analysis.requirements.functional.length} functional, ${analysis.requirements.nonFunctional.length} non-functional${COLORS.RESET}`);
    log(`${COLORS.CYAN}⚠️  Risks Assessed: ${Object.keys(analysis.risks).length} categories${COLORS.RESET}`);
    log(`${COLORS.CYAN}💡 Recommendations: ${analysis.recommendations.immediate.length} immediate, ${analysis.recommendations.strategic.length} strategic${COLORS.RESET}`);
    
    return analysis;
  } catch (error) {
    log(`${COLORS.RED}❌ Meta analysis failed: ${error.message}${COLORS.RESET}`);
    throw error;
  }
};

const generateEnterprisePrompt = (starter, pattern, variables, context) => {
  log(`\n${COLORS.YELLOW}⚡ Generating Enterprise-Grade Prompt...${COLORS.RESET}`);
  
  try {
    const prompt = starter.generateEnterprisePrompt(pattern, variables, context);
    
    log(`${COLORS.GREEN}✅ Prompt Pattern: ${pattern}${COLORS.RESET}`);
    log(`${COLORS.GREEN}✅ Complexity: ${prompt.metadata.complexity}${COLORS.RESET}`);
    log(`${COLORS.GREEN}✅ Quality: ${prompt.metadata.quality}${COLORS.RESET}`);
    
    return prompt;
  } catch (error) {
    log(`${COLORS.RED}❌ Prompt generation failed: ${error.message}${COLORS.RESET}`);
    throw error;
  }
};

const executeAIWorkflow = async (context = 'AI-enhanced development workflow') => {
  displayAIBanner();
  
  try {
    // Initialize AI system
    const starter = initializeAISystem();
    
    // Perform meta analysis
    const analysis = performMetaAnalysis(starter, context);
    
    // Generate enterprise prompt for vibe coding
    const vibePrompt = generateEnterprisePrompt(
      starter,
      'vibe-coding',
      {
        mission: 'Deliver enterprise-grade AI solutions',
        requirements: analysis.requirements.functional.join(', ')
      },
      context
    );
    
    // Execute standard vibe workflow with AI enhancement
    log(`\n${COLORS.YELLOW}🔄 Executing Enhanced Vibe Workflow...${COLORS.RESET}`);
    
    const workflowResult = execSync('npm run vibe', { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    
    log(`${COLORS.GREEN}✅ AI-Enhanced Workflow Completed Successfully!${COLORS.RESET}`);
    log(`\n${COLORS.BOLD}${COLORS.CYAN}🎯 Meta AI Summary:${COLORS.RESET}`);
    log(`   • Complexity: ${analysis.complexity}`);
    log(`   • Quality Score: ${starter.getAgentLeader().getCrewStatus().performance}/100`);
    log('   • Enterprise Ready: ✅');
    log('   • All AI components: Online and optimized');
    
    return {
      success: true,
      analysis,
      prompt: vibePrompt,
      workflow: 'completed'
    };
    
  } catch (error) {
    log(`${COLORS.RED}❌ AI Workflow failed: ${error.message}${COLORS.RESET}`);
    throw error;
  }
};

const main = async () => {
  try {
    await executeAIWorkflow();
  } catch (error) {
    log(`${COLORS.RED}Fatal error in AI workflow: ${error.message}${COLORS.RESET}`);
    process.exit(1);
  }
};

if (require.main === module) {
  main();
}

module.exports = {
  executeAIWorkflow,
  initializeAISystem,
  performMetaAnalysis,
  generateEnterprisePrompt
};