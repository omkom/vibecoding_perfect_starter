# CLAUDE.md — VibeCoding Perfect Starter

Enterprise-grade boilerplate for AI-assisted development with high professional standards.

## Critical Rules

**DO's**:
- Run `npm run vibe` after changes
- Run tests before committing: `npm test`
- Generate tests for new features: `npm run generate-tests`
- Use automated commit workflow
- Follow existing code patterns
- Check code quality: `npm run quality`

**DON'Ts**:
- Never commit without tests
- Never push broken builds
- Never skip automated workflow
- Never commit secrets
- Never bypass quality checks
- Never create files without tests

## Standards

**Testing**: Minimum 80% coverage, unit + integration tests, Arrange-Act-Assert pattern

**Commits**: Automated via `npm run auto-commit`, conventional format, AI attribution

**Performance**: Build <30s, tests <10s, scripts <5s

## Workflow

```bash
npm run vibe           # Full automated workflow
npm run auto-commit    # Smart commit only
npm run generate-tests # Create test files
npm test              # Run test suite
npm run quality       # All quality checks
npm run dev           # Start development
```

## Security

No secrets, input validation, dependency scanning, code review required.

## Discipline
**Transversal** (français, accents, modèle/coût) → `~/.claude/CLAUDE.md`.
