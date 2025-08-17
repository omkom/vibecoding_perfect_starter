// VibeCoding Perfect Starter - Core Tests

describe('VibeCoding Perfect Starter', () => {
  test('should have proper package configuration', () => {
    const packageJson = require('../package.json');
    
    expect(packageJson.name).toBe('vibecoding-perfect-starter');
    expect(packageJson.version).toBeDefined();
    expect(packageJson.description).toContain('AI-powered development');
    expect(packageJson.author).toBe('omkom');
    expect(packageJson.license).toBe('MIT');
  });

  test('should have all required scripts', () => {
    const packageJson = require('../package.json');
    const requiredScripts = [
      'setup',
      'dev',
      'test',
      'generate-tests',
      'lint',
      'format',
      'quality',
      'vibe',
      'auto-commit',
      'init-hooks',
      'deploy'
    ];
    
    requiredScripts.forEach(script => {
      expect(packageJson.scripts[script]).toBeDefined();
    });
  });

  test('should have proper repository configuration', () => {
    const packageJson = require('../package.json');
    
    expect(packageJson.repository.type).toBe('git');
    expect(packageJson.repository.url).toBe('git@github.com:omkom/vibecoding_perfect_starter.git');
    expect(packageJson.bugs.url).toBe('https://github.com/omkom/vibecoding_perfect_starter/issues');
  });

  test('should have required dependencies', () => {
    const packageJson = require('../package.json');
    
    // Development dependencies
    expect(packageJson.devDependencies.jest).toBeDefined();
    expect(packageJson.devDependencies.eslint).toBeDefined();
    expect(packageJson.devDependencies.prettier).toBeDefined();
    
    // Runtime dependencies
    expect(packageJson.dependencies['conventional-commit-types']).toBeDefined();
    expect(packageJson.dependencies['simple-git']).toBeDefined();
  });

  test('should have proper keywords for discoverability', () => {
    const packageJson = require('../package.json');
    const expectedKeywords = ['ai', 'claude', 'boilerplate', 'starter', 'automation'];
    
    expectedKeywords.forEach(keyword => {
      expect(packageJson.keywords).toContain(keyword);
    });
  });
});