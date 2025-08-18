// Test for ai-agent-leader
const { AIAgentLeader, createAIAgentLeader } = require('../src/ai-agent-leader');

describe('AIAgentLeader', () => {
  let leader;

  beforeEach(() => {
    leader = createAIAgentLeader();
  });

  test('should be defined', () => {
    expect(AIAgentLeader).toBeDefined();
    expect(createAIAgentLeader).toBeDefined();
  });

  test('should initialize with crew coordination', () => {
    expect(leader.isReady()).toBe(true);
    const status = leader.getCrewStatus();
    expect(status.readiness).toBe('enterprise-ready');
  });

  test('should register agents properly', () => {
    const agentConfig = {
      name: 'Test Agent',
      capabilities: ['testing', 'analysis'],
      role: 'tester'
    };
    
    const agent = leader.registerAgent('test-agent', agentConfig);
    expect(agent.id).toBe('test-agent');
    expect(agent.status).toBe('registered');
  });

  test('should orchestrate enterprise projects', () => {
    const projectConfig = {
      id: 'test-project',
      name: 'Test Project',
      complexity: 'high',
      requirements: ['requirement1', 'requirement2'],
      description: 'Test project for AI orchestration'
    };
    
    const execution = leader.orchestrateProject(projectConfig);
    expect(execution.projectId).toBe('test-project');
    expect(execution.status).toBe('executing');
  });

  test('should validate project configurations', () => {
    expect(() => {
      leader.orchestrateProject({ invalid: 'config' });
    }).toThrow('Project configuration missing');
  });
});
