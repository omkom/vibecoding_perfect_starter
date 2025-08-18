# VibeCoding Coding Standards

## Core Standards
- **TypeScript**: Strict mode, no `any` types
- **Testing**: Comprehensive coverage with Jest
- **Linting**: ESLint with enterprise rules
- **Formatting**: Prettier with consistent style
- **Security**: Zero tolerance for vulnerabilities

## File Naming Conventions
- **Components**: PascalCase (e.g., `MetaAIAgent.js`)
- **Scripts**: kebab-case (e.g., `vibe-workflow.js`)
- **Functions**: camelCase (e.g., `generatePrompt`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)

## Code Organization
```javascript
// 1. Imports (external, then internal)
const { execSync } = require('child_process');
const { createMetaAIAgent } = require('./meta-ai-agent');

// 2. Constants
const COLORS = { GREEN: '\x1b[32m', RESET: '\x1b[0m' };

// 3. Main class/function
class WorkflowOrchestrator {
  // Implementation
}

// 4. Factory functions
const createOrchestrator = () => new WorkflowOrchestrator().init();

// 5. Exports
module.exports = { WorkflowOrchestrator, createOrchestrator };
```

## Error Handling Pattern
```javascript
try {
  const result = await operation();
  return { success: true, data: result };
} catch (error) {
  console.error(`Operation failed: ${error.message}`);
  return { success: false, error: error.message };
}
```

## Testing Requirements
- Every public method needs tests
- Error cases must be tested
- Integration tests for workflows
- Performance tests for critical paths

## Documentation Standards
- JSDoc for all public APIs
- README for each major module
- Inline comments for complex logic
- Architecture diagrams for system design