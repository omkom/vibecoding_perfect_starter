// Test for workflow-orchestrator
const { WorkflowOrchestrator, createWorkflowOrchestrator } = require('../src/workflow-orchestrator');

describe('WorkflowOrchestrator', () => {
  let orchestrator;

  beforeEach(() => {
    orchestrator = createWorkflowOrchestrator();
  });

  test('should be defined', () => {
    expect(WorkflowOrchestrator).toBeDefined();
    expect(createWorkflowOrchestrator).toBeDefined();
  });

  test('should initialize with workflow configuration', () => {
    expect(orchestrator.isReady()).toBe(true);
    const status = orchestrator.getWorkflowStatus();
    expect(status.name).toContain('VibeCoding');
    expect(status.vision).toContain('MVPs in 7 days');
  });

  test('should support different execution modes', () => {
    orchestrator.setExecutionMode('speed_run');
    const mode = orchestrator.getExecutionMode();
    expect(mode.mode).toBe('speed_run');
    expect(mode.config.duration_days).toBe(7);
  });

  test('should provide agent capabilities', () => {
    const capabilities = orchestrator.getAgentCapabilities();
    expect(capabilities.Agent_PM).toBeDefined();
    expect(capabilities.Agent_Dev).toBeDefined();
    expect(capabilities.Agent_QA).toBeDefined();
  });

  test('should provide tech stack information', () => {
    const stack = orchestrator.getTechStack();
    expect(stack.frontend).toBeDefined();
    expect(stack.backend).toBeDefined();
    expect(stack.infrastructure).toBeDefined();
  });

  test('should provide quality gates', () => {
    const gates = orchestrator.getQualityGates();
    expect(gates.testing.unit_coverage_min).toBe(85);
    expect(gates.security.vulnerability_scan).toBe('required');
  });

  test('should execute project workflow', () => {
    const projectConfig = {
      id: 'test-project',
      name: 'Test Project',
      complexity: 'standard',
      requirements: ['auth', 'dashboard']
    };

    const execution = orchestrator.executeWorkflow(projectConfig);
    expect(execution.projectId).toBe('test-project');
    expect(execution.totalSteps).toBeGreaterThan(0);
    expect(execution.success).toBe(true);
  });

  test('should validate execution mode changes', () => {
    expect(() => {
      orchestrator.setExecutionMode('invalid_mode');
    }).toThrow('Invalid execution mode');
  });
});
