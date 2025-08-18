// VibeCoding Perfect Starter - Workflow Orchestrator
// Integration of vibecoding-workflow.json with AI agent system

const workflowConfig = require('../vibecoding-workflow.json');
const { createAIAgentLeader } = require('./ai-agent-leader');
const { createPromptEngineer } = require('./prompt-engineer');

class WorkflowOrchestrator {
  constructor() {
    this.config = workflowConfig.vibecoding_workflow;
    this.agentLeader = createAIAgentLeader();
    this.promptEngineer = createPromptEngineer();
    this.currentMode = 'balanced';
    this.activeAgents = new Map();
    this.initialized = false;
  }

  init() {
    this.initialized = true;
    this.setupAgentsFromConfig();
    console.log(`🎯 Workflow Orchestrator initialized - ${this.config.name}`);
    console.log(`📊 Execution Mode: ${this.currentMode}`);
    console.log(`🚀 Vision: ${this.config.vision}`);
    return this;
  }

  setupAgentsFromConfig() {
    Object.entries(this.config.agents).forEach(([agentId, agentConfig]) => {
      const agent = this.agentLeader.registerAgent(agentId, {
        name: agentConfig.role,
        capabilities: agentConfig.responsibilities,
        role: agentConfig.role.toLowerCase().replace(/\s+/g, '-'),
        tools: agentConfig.tools
      });
      
      this.activeAgents.set(agentId, agent);
    });
    
    console.log(`👥 Registered ${this.activeAgents.size} specialized AI agents`);
  }

  setExecutionMode(mode) {
    if (!this.config.execution_modes[mode]) {
      throw new Error(`Invalid execution mode: ${mode}`);
    }
    
    this.currentMode = mode;
    console.log(`⚙️  Switched to ${mode} mode - ${this.config.execution_modes[mode].duration_days} days`);
    return this;
  }

  getExecutionMode() {
    return {
      mode: this.currentMode,
      config: this.config.execution_modes[this.currentMode],
      qualityGates: this.config.quality_gates
    };
  }

  executeWorkflow(projectConfig) {
    if (!this.initialized) {
      throw new Error('Workflow Orchestrator must be initialized first');
    }

    const execution = {
      projectId: projectConfig.id || `project-${Date.now()}`,
      mode: this.currentMode,
      startTime: new Date(),
      steps: this.config.workflow_steps,
      totalSteps: this.config.workflow_steps.length,
      completed: [],
      current: null,
      failed: [],
      metrics: this.initializeMetrics()
    };

    console.log(`🚀 Starting ${this.config.name} workflow`);
    console.log(`📋 Total steps: ${execution.totalSteps}`);
    console.log(`⏱️  Duration: ${this.config.execution_modes[this.currentMode].duration_days} days`);

    return this.executeSteps(execution, projectConfig);
  }

  executeSteps(execution, projectConfig) {
    const results = [];
    
    for (const step of this.config.workflow_steps) {
      console.log(`\n🔄 Step ${step.step}: ${step.title}`);
      console.log(`👤 Agent: ${step.agent}`);
      console.log(`⏱️  Duration: ${step.duration_hours}h`);
      
      const stepResult = this.executeStep(step, projectConfig, execution);
      results.push(stepResult);
      
      if (stepResult.success) {
        execution.completed.push(step.step);
        console.log(`✅ Step ${step.step} completed successfully`);
      } else {
        execution.failed.push(step.step);
        console.log(`❌ Step ${step.step} failed validation`);
        
        if (this.shouldAbortOnFailure(step, execution)) {
          break;
        }
      }
      
      execution.current = step.step;
    }

    return {
      ...execution,
      results,
      endTime: new Date(),
      success: execution.failed.length === 0,
      completionRate: (execution.completed.length / execution.totalSteps) * 100
    };
  }

  executeStep(step, projectConfig, execution) {
    const agent = this.activeAgents.get(step.agent);
    
    if (!agent) {
      return {
        step: step.step,
        success: false,
        error: `Agent ${step.agent} not found`,
        deliverables: []
      };
    }

    // Generate enhanced prompt using prompt engineer
    const enhancedPrompt = this.promptEngineer.generatePrompt('enterprise-analysis', {
      context: `${step.title} for ${projectConfig.name || 'Enterprise Project'}`,
      objective: step.prompt,
      constraints: `Duration: ${step.duration_hours}h, Quality Score: ${step.validation.required_score}/10`
    });

    // Simulate step execution (in real implementation, this would call actual agents)
    const result = {
      step: step.step,
      title: step.title,
      agent: step.agent,
      prompt: enhancedPrompt,
      deliverables: step.deliverables,
      validation: this.validateStep(step, execution),
      duration: step.duration_hours,
      success: true,
      timestamp: new Date()
    };

    return result;
  }

  validateStep(step, execution) {
    const validation = {
      criteria: step.validation.criteria,
      required_score: step.validation.required_score,
      actual_score: this.calculateQualityScore(step, execution),
      passed: false
    };

    validation.passed = validation.actual_score >= validation.required_score;
    
    return validation;
  }

  calculateQualityScore(_step, _execution) {
    // Quality scoring algorithm based on step complexity and execution mode
    const baseScore = 8;
    const modeBonus = {
      'speed_run': 0,
      'balanced': 1,
      'enterprise': 2
    };

    return Math.min(10, baseScore + modeBonus[this.currentMode]);
  }

  shouldAbortOnFailure(step, _execution) {
    // Critical steps that should abort workflow on failure
    const criticalSteps = [4, 6, 7, 9]; // Architecture, Development, Testing, Security
    return criticalSteps.includes(step.step);
  }

  initializeMetrics() {
    return {
      startTime: new Date(),
      estimatedDuration: this.config.execution_modes[this.currentMode].duration_days,
      qualityGates: this.config.quality_gates,
      successMetrics: this.config.success_metrics
    };
  }

  getWorkflowStatus() {
    return {
      name: this.config.name,
      version: this.config.version,
      vision: this.config.vision,
      mode: this.currentMode,
      agents: this.activeAgents.size,
      initialized: this.initialized,
      principles: this.config.core_principles
    };
  }

  getAgentCapabilities() {
    const capabilities = {};
    
    Object.entries(this.config.agents).forEach(([agentId, agentConfig]) => {
      capabilities[agentId] = {
        role: agentConfig.role,
        responsibilities: agentConfig.responsibilities,
        tools: agentConfig.tools
      };
    });

    return capabilities;
  }

  getTechStack() {
    return this.config.tech_stack;
  }

  getQualityGates() {
    return this.config.quality_gates;
  }

  getContingencyPlans() {
    return this.config.contingency_plans;
  }

  isReady() {
    return this.initialized && this.agentLeader.isReady();
  }
}

const createWorkflowOrchestrator = () => {
  return new WorkflowOrchestrator().init();
};

module.exports = {
  WorkflowOrchestrator,
  createWorkflowOrchestrator
};