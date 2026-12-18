# Contributing to Wordle Clone

Thank you for your interest in contributing! This document outlines the process for contributing to this project.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/ARtorias742/Wordle-clone/issues)
2. If not, create a new issue using the **Bug Report** template
3. Include:
   - Clear description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (browser, OS, device)
   - Screenshots if applicable

### Suggesting Features

1. Check existing [Issues](https://github.com/ARtorias742/Wordle-clone/issues) and [Discussions](https://github.com/ARtorias742/Wordle-clone/discussions)
2. Create a new issue using the **Feature Request** template
3. Describe the feature, use case, and any implementation ideas

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature-name`
3. Make your changes
4. Run tests and linting locally:
   ```bash
   # Install dependencies
   npm ci

   # Run checks
   npm run lint
   npm run typecheck
   npm run test
   npm run test:e2e
   ```
5. Commit with conventional commits:
   ```bash
   git commit -m "feat: add new feature"
   ```
6. Push to your fork and create a Pull Request
7. Fill out the PR template completely

## Development Setup

### Prerequisites

- Node.js 20+
- npm 10+

### Quick Start

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/Wordle-clone.git
cd Wordle-clone

# Install dependencies
npm ci

# Start dev server
npm run dev

# Run tests
npm test

# Run E2E tests
npm run test:e2e
```

## Coding Standards

### TypeScript

- Strict mode enabled
- No `any` types allowed
- Explicit return types for public functions
- Use `type` over `interface` for simple types

### React

- Functional components with hooks
- Use `React.memo` for performance
- Prefer composition over inheritance
- Use CSS modules or CSS variables for styling

### Testing

- Write unit tests for all new functionality
- Aim for >80% coverage on critical paths
- Use Vitest for unit tests
- Use Playwright for E2E tests
- Test accessibility with axe-core

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

### Linting & Formatting

```bash
# Lint
npm run lint

# Auto-fix
npm run lint:fix

# Format
npm run format

# Type check
npm run typecheck
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding missing tests
- `chore`: Maintenance tasks

Examples:
```
feat(game): add hard mode toggle
fix(keyboard): handle backspace on empty input
docs(readme): update installation instructions
```

## Architecture Guidelines

### Adding New Features

1. Create types in `src/types/`
2. Add utilities in `src/utils/`
3. Create hooks in `src/hooks/`
4. Build components in `src/components/`
5. Add styles in `src/styles/`
6. Write tests in `tests/`

### State Management

- Use React hooks for local state
- Use context for global state
- Persist to localStorage via `src/utils/storage.ts`

### Accessibility

- Semantic HTML5 elements
- ARIA labels and live regions
- Keyboard navigation support
- Color contrast (WCAG AA)
- Reduced motion support
- Screen reader announcements

## Security

- Never commit secrets, API keys, or credentials
- Use `.env.example` for environment variable templates
- Run `gitleaks` before committing
- Report security vulnerabilities privately (see SECURITY.md)

## License

By contributing, you agree that your contributions will be licensed under the project's [GPL-3.0-or-later](LICENSE) license.