# 🤖 Claude AI Assistant Guide

## Project Context
This is the **VibeCoding Perfect Starter** - an enterprise-grade boilerplate for AI-assisted development. Your mission is to help developers create high-quality code efficiently while maintaining professional standards.

## Critical Development Rules

### ✅ DO's
- **ALWAYS** run `npm run vibe` after making significant changes
- **ALWAYS** run tests before committing: `npm test`
- **ALWAYS** generate tests for new functionality: `npm run generate-tests`
- **ALWAYS** use the automated commit workflow for consistency
- **ALWAYS** follow the existing code patterns and conventions
- **ALWAYS** update documentation when adding features
- **ALWAYS** check code quality with `npm run quality`
- **ALWAYS** push to remote after successful tests

### ❌ DON'Ts
- **NEVER** commit without running tests first
- **NEVER** push code that breaks the build
- **NEVER** skip the automated workflow
- **NEVER** commit secrets or sensitive data
- **NEVER** bypass quality checks
- **NEVER** create files without proper tests
- **NEVER** ignore linting errors in production code

## Code Quality Standards

### Testing Requirements
- **Coverage**: Minimum 80% code coverage
- **Test Types**: Unit tests for all functions, integration tests for workflows
- **Test Naming**: Descriptive test names explaining the expected behavior
- **Test Structure**: Arrange, Act, Assert pattern

### Commit Standards
- Use the automated commit system: `npm run auto-commit`
- All commits include AI collaboration attribution
- Conventional commit format automatically applied
- Perfect commit messages generated based on changes

### Performance Standards
- **Build Time**: Maximum 30 seconds
- **Test Execution**: Maximum 10 seconds
- **Script Execution**: Maximum 5 seconds for utility scripts

## Security Best Practices

1. **No Secrets**: Never commit API keys, passwords, or tokens
2. **Input Validation**: Always validate user inputs
3. **Dependency Scanning**: Regular security audits
4. **Code Review**: All changes reviewed before merge

## Git Workflow

### Automated Workflow (Recommended)
```bash
npm run vibe
```
This command:
1. Stages all changes (`git add .`)
2. Runs comprehensive tests
3. Generates intelligent commit message
4. Commits changes
5. Pushes to remote (only if tests pass)

### Manual Workflow
```bash
npm run generate-tests  # Generate tests for new code
npm test               # Run test suite
npm run quality        # Quality checks
npm run auto-commit    # Smart commit
git push origin main   # Push to remote
```

## Development Commands

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `npm run vibe` | Full automated workflow | After making changes |
| `npm run auto-commit` | Smart commit only | When you want to commit without push |
| `npm run generate-tests` | Create test files | When adding new functionality |
| `npm test` | Run test suite | Before committing |
| `npm run quality` | All quality checks | Before important commits |
| `npm run dev` | Start development | Beginning of coding session |

## Emergency Procedures

### If Tests Fail
1. Fix the failing tests immediately
2. Do NOT bypass test failures
3. Use `npm run generate-tests` to add missing tests
4. Re-run `npm run vibe` after fixes

### If Build Fails
1. Check the error output carefully
2. Fix syntax or dependency issues
3. Run `npm run quality` to verify fixes
4. Restart the workflow

### If Push Fails
1. Check remote repository access
2. Verify branch permissions
3. Pull latest changes if needed: `git pull origin main`
4. Resolve conflicts and retry

## Common Issues & Solutions

### Issue: "No tests found"
**Solution**: Run `npm run generate-tests` to create test structure

### Issue: "Linting errors"
**Solution**: Run `npm run lint` to auto-fix issues

### Issue: "Git push rejected"
**Solution**: Pull latest changes, resolve conflicts, re-run workflow

### Issue: "Coverage below threshold"
**Solution**: Add more comprehensive tests with `npm run generate-tests`

## AI Collaboration Best Practices

1. **Be Specific**: Provide clear, detailed requirements
2. **Use Workflows**: Always use the automated workflows provided
3. **Test Everything**: Generate and run tests for all new code
4. **Document Changes**: Update relevant documentation
5. **Follow Patterns**: Maintain consistency with existing code

## Project Structure

```
vibecoding-perfect-starter/
├── scripts/           # Automation scripts
│   ├── vibe-workflow.js
│   ├── auto-commit.js
│   ├── generate-tests.js
│   └── dev.js
├── tests/            # Test files
├── src/              # Source code
├── docs/             # Documentation
├── package.json      # Project configuration
├── CLAUDE.md         # This file
└── README.md         # Project overview
```

## Success Metrics

- ✅ Tests pass consistently
- ✅ Code coverage > 80%
- ✅ No linting errors
- ✅ Automated workflow completes successfully
- ✅ Documentation stays current
- ✅ Performance benchmarks met

---

**Remember**: This boilerplate is designed for perfection. Use the automated workflows and maintain the high standards established. Every commit should represent production-ready code.