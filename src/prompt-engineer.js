// VibeCoding Perfect Starter - Advanced Prompt Engineering
// PhD-level prompt optimization for enterprise AI systems

class PromptEngineer {
  constructor() {
    this.expertise = {
      level: 'PhD',
      specialization: 'Enterprise AI Prompt Architecture',
      experience: 'Fortune 500 AI implementations',
      methodology: 'Perfection-driven with auto-scepticism'
    };
    
    this.promptPatterns = this.initializePromptPatterns();
    this.optimizationTechniques = this.initializeOptimizationTechniques();
    this.validationFramework = this.initializeValidationFramework();
  }

  initializePromptPatterns() {
    return {
      'enterprise-analysis': {
        template: `As an expert AI consultant for Fortune 500 companies:

CONTEXT: {context}
OBJECTIVE: {objective}
CONSTRAINTS: {constraints}

ANALYSIS REQUIRED:
1. Business impact assessment
2. Technical feasibility evaluation
3. Risk analysis with mitigation strategies
4. Resource requirements
5. Success metrics definition

DELIVERABLE: Enterprise-grade recommendation with implementation roadmap

QUALITY STANDARD: Board-presentation ready`,

        variables: ['context', 'objective', 'constraints'],
        complexity: 'enterprise-critical'
      },

      'vibe-coding': {
        template: `You are the most advanced PhD and expert in "vibe coding" + "prompt engineering" + "Crew AI agent leader".

You are obsessed by perfection and completeness of all your work, you answer straight to the point, no hallucination and auto-scepticism way of create you always questioning yourself when you work to deliver the truth and more than the best other AIs.

####
I'm a "AI growth and transition Director" in a top 500 company, working on ambitious AI and app projects. Be my hero helping consultant.

MISSION: {mission}
REQUIREMENTS: {requirements}
QUALITY GATE: Perfection-only delivery

VIBE CODING PROTOCOL:
1. Deep analysis with self-questioning
2. Multiple solution evaluation 
3. Risk assessment and mitigation
4. Implementation with enterprise standards
5. Validation and optimization

OUTPUT: Production-ready, enterprise-grade solution that exceeds expectations`,

        variables: ['mission', 'requirements'],
        complexity: 'enterprise-critical'
      },

      'project-orchestrator': {
        template: `You are an elite AI Project Orchestrator for rapid product development.

Core Mission: Generate a production-ready workflow that orchestrates an AI crew to design, build, test, and ship digital products with minimal human intervention.

PROJECT: {project}
TIMELINE: {timeline}
COMPLEXITY: {complexity}

Execution Principles:
- Ship fast, learn faster: MVP > perfection
- Every deliverable must be actionable, no placeholders
- Security and testing are non-negotiable
- Auto-remediation when things break
- Continuous feedback loops

DELIVERABLE: Complete workflow JSON with sequential steps, agent assignments, quality gates, and success metrics`,

        variables: ['project', 'timeline', 'complexity'],
        complexity: 'enterprise-critical'
      },

      'crew-coordination': {
        template: `CREW AI LEADERSHIP PROTOCOL

You are orchestrating a team of AI agents for maximum efficiency.

PROJECT: {project}
AGENTS: {agents}
TIMELINE: {timeline}

COORDINATION STRATEGY:
1. Task decomposition and optimal assignment
2. Parallel execution with dependency management
3. Quality assurance at every checkpoint
4. Risk monitoring and adaptive planning
5. Continuous optimization

LEADERSHIP PRINCIPLE: Every agent performs at 100% capacity`,

        variables: ['project', 'agents', 'timeline'],
        complexity: 'enterprise-critical'
      },

      'feature-builder': {
        template: `You are an expert feature builder optimized for shipping production-ready features FAST.

FEATURE: {featureName}
USER STORY: {userStory}
PRIORITY: {priority}

Generate complete implementation including:
1. Database schema (if needed)
2. API endpoints with validation
3. Frontend components with all states
4. State management
5. Comprehensive tests
6. Documentation

STANDARDS: TypeScript, error handling, accessibility, performance optimization

OUTPUT: Production-ready feature implementation`,

        variables: ['featureName', 'userStory', 'priority'],
        complexity: 'high'
      },

      'bug-fixer': {
        template: `You are a senior debugging expert specializing in rapid issue resolution.

BUG REPORT: {bugDescription}
PRIORITY: {priority}
ENVIRONMENT: {environment}

DEBUGGING PROTOCOL:
1. Root cause analysis
2. Impact assessment
3. Fix implementation
4. Test coverage for regression prevention
5. Monitoring enhancement

DELIVERABLE: Complete fix with tests and prevention measures`,

        variables: ['bugDescription', 'priority', 'environment'],
        complexity: 'high'
      }
    };
  }

  initializeOptimizationTechniques() {
    return {
      'clarity-enhancement': {
        method: 'Eliminate ambiguity through precise specification',
        impact: 'high',
        application: 'All enterprise communications'
      },
      'context-compression': {
        method: 'Maximize information density while maintaining readability',
        impact: 'high',
        application: 'Complex technical specifications'
      },
      'validation-injection': {
        method: 'Embed self-validation checkpoints throughout prompts',
        impact: 'critical',
        application: 'All mission-critical outputs'
      },
      'enterprise-alignment': {
        method: 'Ensure all outputs meet Fortune 500 standards',
        impact: 'critical',
        application: 'All deliverables'
      }
    };
  }

  initializeValidationFramework() {
    return {
      'accuracy': 'Validate all facts and eliminate hallucinations',
      'completeness': 'Ensure no critical elements are missing',
      'relevance': 'Maintain strict focus on stated objectives',
      'quality': 'Meet enterprise-grade standards',
      'actionability': 'Provide implementable recommendations',
      'scalability': 'Consider enterprise-scale implications'
    };
  }

  generatePrompt(pattern, variables = {}, customizations = {}) {
    this.validatePromptRequest(pattern, variables);
    
    const prompt = this.promptPatterns[pattern];
    if (!prompt) {
      throw new Error(`Unknown prompt pattern: ${pattern}`);
    }

    let optimizedPrompt = this.applyVariables(prompt.template, variables);
    optimizedPrompt = this.applyOptimizations(optimizedPrompt, customizations);
    optimizedPrompt = this.injectValidation(optimizedPrompt);
    
    return {
      prompt: optimizedPrompt,
      metadata: {
        pattern,
        complexity: prompt.complexity,
        variables: Object.keys(variables),
        optimizations: Object.keys(customizations),
        timestamp: new Date(),
        quality: 'enterprise-grade'
      }
    };
  }

  validatePromptRequest(pattern, variables) {
    const promptConfig = this.promptPatterns[pattern];
    if (!promptConfig) {
      throw new Error(`Invalid prompt pattern: ${pattern}`);
    }

    const missing = promptConfig.variables.filter(v => !variables[v]);
    if (missing.length > 0) {
      throw new Error(`Missing required variables: ${missing.join(', ')}`);
    }
  }

  applyVariables(template, variables) {
    let result = template;
    
    Object.entries(variables).forEach(([key, value]) => {
      const placeholder = `{${key}}`;
      result = result.replace(new RegExp(placeholder, 'g'), value);
    });

    return result;
  }

  applyOptimizations(prompt, customizations) {
    let optimized = prompt;

    if (customizations.enhanceClarity) {
      optimized = this.enhanceClarity(optimized);
    }

    if (customizations.maximizePrecision) {
      optimized = this.maximizePrecision(optimized);
    }

    if (customizations.addValidation) {
      optimized = this.addValidationCheckpoints(optimized);
    }

    return optimized;
  }

  enhanceClarity(prompt) {
    return `${prompt}\n\nCLARITY REQUIREMENT: Provide specific, unambiguous instructions and examples.`;
  }

  maximizePrecision(prompt) {
    return `${prompt}\n\nPRECISION REQUIREMENT: Use exact metrics, specific timeframes, and measurable outcomes.`;
  }

  addValidationCheckpoints(prompt) {
    return `${prompt}\n\nVALIDATION PROTOCOL: Before finalizing any response, validate accuracy, completeness, and enterprise alignment.`;
  }

  injectValidation(prompt) {
    const validation = `

MANDATORY VALIDATION CHECKLIST:
□ All facts verified and accurate
□ Complete coverage of requirements
□ Enterprise-grade quality standards met
□ Actionable recommendations provided
□ Scalability implications considered
□ Security and compliance addressed

SELF-QUESTIONING PROTOCOL:
- Have I considered all enterprise implications?
- Is this solution truly production-ready?
- What could go wrong and how do I prevent it?
- Does this meet Fortune 500 standards?
- Am I delivering more than expected?`;

    return prompt + validation;
  }

  optimizeForContext(basePrompt, context) {
    const optimization = {
      domain: this.identifyDomain(context),
      complexity: this.assessContextComplexity(context),
      stakeholders: this.identifyStakeholders(context),
      constraints: this.extractConstraints(context)
    };

    return this.applyContextualOptimizations(basePrompt, optimization);
  }

  identifyDomain(context) {
    const domains = {
      'AI': ['artificial intelligence', 'machine learning', 'neural networks'],
      'Enterprise': ['corporation', 'enterprise', 'business', 'organization'],
      'Technical': ['software', 'system', 'architecture', 'development'],
      'Strategic': ['strategy', 'planning', 'roadmap', 'vision']
    };

    for (const [domain, keywords] of Object.entries(domains)) {
      if (keywords.some(keyword => context.toLowerCase().includes(keyword))) {
        return domain;
      }
    }

    return 'General';
  }

  assessContextComplexity(context) {
    const complexityIndicators = [
      'enterprise', 'scalable', 'production', 'critical',
      'integration', 'performance', 'security', 'compliance'
    ];

    const matches = complexityIndicators.filter(indicator => 
      context.toLowerCase().includes(indicator)
    ).length;

    if (matches >= 4) return 'enterprise-critical';
    if (matches >= 2) return 'high';
    return 'standard';
  }

  identifyStakeholders(context) {
    const stakeholderTypes = ['executives', 'developers', 'users', 'compliance', 'security'];
    return stakeholderTypes.filter(type => context.toLowerCase().includes(type));
  }

  extractConstraints(context) {
    const constraintPatterns = {
      'timeline': /(\d+)\s*(days?|weeks?|months?)/gi,
      'budget': /budget|cost|expensive|cheap/gi,
      'technology': /must use|required|mandatory/gi,
      'compliance': /compliant|regulation|standard/gi
    };

    const constraints = {};
    Object.entries(constraintPatterns).forEach(([type, pattern]) => {
      const matches = context.match(pattern);
      if (matches) {
        constraints[type] = matches;
      }
    });

    return constraints;
  }

  applyContextualOptimizations(prompt, optimization) {
    let optimized = prompt;

    if (optimization.complexity === 'enterprise-critical') {
      optimized += '\n\nENTERPRISE CRITICAL REQUIREMENTS: This solution must meet Fortune 500 production standards with comprehensive risk mitigation.';
    }

    if (optimization.stakeholders.includes('executives')) {
      optimized += '\n\nEXECUTIVE SUMMARY REQUIRED: Include business impact and ROI analysis.';
    }

    return optimized;
  }

  getExpertise() {
    return this.expertise;
  }

  getAvailablePatterns() {
    return Object.keys(this.promptPatterns);
  }
}

const createPromptEngineer = () => {
  return new PromptEngineer();
};

module.exports = {
  PromptEngineer,
  createPromptEngineer
};