// Test for meta-ai-agent
const { MetaAIAgent, createMetaAIAgent } = require('../src/meta-ai-agent');

describe('MetaAIAgent', () => {
  let agent;

  beforeEach(() => {
    agent = createMetaAIAgent();
  });

  test('should be defined', () => {
    expect(MetaAIAgent).toBeDefined();
    expect(createMetaAIAgent).toBeDefined();
  });

  test('should have PhD-level expertise persona', () => {
    const persona = agent.getPersona();
    expect(persona.expertise).toContain('vibe coding');
    expect(persona.expertise).toContain('prompt engineering');
    expect(persona.role).toContain('AI Growth and Transition Director');
  });

  test('should provide core prompt with enterprise standards', () => {
    const prompt = agent.getCorePrompt();
    expect(prompt).toContain('PhD and expert');
    expect(prompt).toContain('Fortune 500');
    expect(prompt).toContain('perfection and completeness');
  });

  test('should analyze tasks with enterprise methodology', () => {
    const task = 'Implement enterprise AI system with scalability';
    const analysis = agent.analyzeTask(task);
    
    expect(analysis.complexity).toBeDefined();
    expect(analysis.requirements).toBeDefined();
    expect(analysis.risks).toBeDefined();
    expect(analysis.recommendations).toBeDefined();
    expect(analysis.selfValidation).toBeDefined();
  });

  test('should assess complexity correctly', () => {
    const highComplexityTask = 'enterprise AI integration with scalability';
    const analysis = agent.analyzeTask(highComplexityTask);
    expect(analysis.complexity).toBe('enterprise-critical');
  });

  test('should be ready after initialization', () => {
    expect(agent.isReady()).toBe(true);
  });
});
