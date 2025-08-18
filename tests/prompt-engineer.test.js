// Test for prompt-engineer
const { PromptEngineer, createPromptEngineer } = require('../src/prompt-engineer');

describe('PromptEngineer', () => {
  let engineer;

  beforeEach(() => {
    engineer = createPromptEngineer();
  });

  test('should be defined', () => {
    expect(PromptEngineer).toBeDefined();
    expect(createPromptEngineer).toBeDefined();
  });

  test('should have PhD-level expertise', () => {
    const expertise = engineer.getExpertise();
    expect(expertise.level).toBe('PhD');
    expect(expertise.specialization).toContain('Enterprise AI');
  });

  test('should provide available prompt patterns', () => {
    const patterns = engineer.getAvailablePatterns();
    expect(patterns).toContain('enterprise-analysis');
    expect(patterns).toContain('vibe-coding');
    expect(patterns).toContain('crew-coordination');
  });

  test('should generate enterprise prompts', () => {
    const prompt = engineer.generatePrompt('vibe-coding', {
      mission: 'Test mission',
      requirements: 'Test requirements'
    });
    
    expect(prompt.prompt).toContain('Test mission');
    expect(prompt.metadata.quality).toBe('enterprise-grade');
  });

  test('should optimize prompts for context', () => {
    const basePrompt = 'Test prompt';
    const context = 'enterprise AI development';
    const optimized = engineer.optimizeForContext(basePrompt, context);
    
    expect(optimized).toContain('Test prompt');
    expect(typeof optimized).toBe('string');
  });
});
