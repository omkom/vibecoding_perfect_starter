// Auto-generated test for index
const { VibeCodingStarter, createStarter } = require('../src/index');

describe('VibeCodingStarter', () => {
  let starter;

  beforeEach(() => {
    starter = new VibeCodingStarter();
  });

  test('should be defined', () => {
    expect(VibeCodingStarter).toBeDefined();
    expect(createStarter).toBeDefined();
  });

  test('should initialize properly', () => {
    expect(starter.initialized).toBe(false);
    const result = starter.init();
    expect(starter.initialized).toBe(true);
    expect(result).toBe(starter);
  });

  test('should return correct info', () => {
    starter.init();
    const info = starter.getInfo();
    
    expect(info.name).toBe('vibecoding-perfect-starter');
    expect(info.version).toBeDefined();
    expect(info.initialized).toBe(true);
    expect(info.description).toContain('AI-powered development');
  });

  test('should check ready status correctly', () => {
    expect(starter.isReady()).toBe(false);
    starter.init();
    expect(starter.isReady()).toBe(true);
  });

  test('createStarter factory function works', () => {
    const instance = createStarter();
    expect(instance).toBeInstanceOf(VibeCodingStarter);
    expect(instance.isReady()).toBe(true);
  });

  test('should provide access to AI components', () => {
    starter.init();
    expect(starter.getMetaAgent()).toBeDefined();
    expect(starter.getAgentLeader()).toBeDefined();
    expect(starter.getPromptEngineer()).toBeDefined();
  });

  test('should generate enterprise prompts', () => {
    starter.init();
    const prompt = starter.generateEnterprisePrompt('vibe-coding', {
      mission: 'Test mission',
      requirements: 'Test requirements'
    }, 'enterprise context');
    
    expect(prompt.enterprise).toBe(true);
    expect(prompt.prompt).toContain('Test mission');
  });

  test('should orchestrate AI projects', () => {
    starter.init();
    const result = starter.orchestrateAIProject({
      id: 'test',
      name: 'Test Project',
      complexity: 'high',
      requirements: ['req1'],
      description: 'Test enterprise AI project'
    });
    
    expect(result.ready).toBe(true);
    expect(result.analysis).toBeDefined();
    expect(result.execution).toBeDefined();
  });
});
