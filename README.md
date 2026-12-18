# Wordle Clone

A production-ready Wordle clone built with React 18, TypeScript, and Vite. Features daily words, statistics tracking, dark mode, accessibility support, and comprehensive testing.

## Features

- 🎮 **Classic Wordle Gameplay** — 6 attempts to guess a 5-letter word
- 📅 **Daily Words** — Deterministic daily word from curated dictionary
- 📊 **Statistics Tracking** — Win streak, distribution, games played (localStorage)
- 🌙 **Dark/Light Mode** — System preference detection with manual toggle
- ♿ **Full Accessibility** — WCAG 2.1 AA, keyboard navigation, screen reader support
- ⌨️ **Keyboard Support** — Physical and on-screen keyboard
- 📱 **Responsive Design** — Mobile-first, works on all screen sizes
- 🧪 **Comprehensive Testing** — Unit, integration, and E2E tests
- 🔒 **Type Safe** — Strict TypeScript with zero `any`
- 🚀 **Fast Build** — Vite with optimized production bundle
- 🐳 **Container Ready** — Multi-stage Docker build, nginx serving

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Run E2E tests
npm run test:e2e

# Type check
npm run typecheck

# Lint
npm run lint
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Docker

```bash
# Build image
docker build -t wordle-clone .

# Run container
docker run --rm -p 8080:80 wordle-clone

# Or use docker-compose
docker compose up -d
```

## Architecture

```
wordle-clone/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Board.tsx       # Game board with rows
│   │   ├── Keyboard.tsx    # On-screen keyboard
│   │   ├── Stats.tsx       # Statistics modal
│   │   ├── Settings.tsx    # Settings modal
│   │   └── ui/             # Reusable UI primitives
│   ├── hooks/              # Custom React hooks
│   │   ├── useGame.ts      # Game state management
│   │   ├── useWords.ts     # Word dictionary & daily word
│   │   ├── useStats.ts     # Statistics persistence
│   │   └── useTheme.ts     # Theme management
│   ├── utils/              # Utility functions
│   │   ├── words.ts        # Word list & validation
│   │   ├── date.ts         # Daily word calculation
│   │   └── storage.ts      # localStorage helpers
│   ├── types/              # TypeScript types
│   ├── styles/             # CSS modules / global styles
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
├── tests/
│   ├── unit/               # Unit tests (Vitest)
│   ├── integration/        # Integration tests
│   └── e2e/                # E2E tests (Playwright)
├── .github/workflows/      # CI/CD pipelines
├── Dockerfile              # Multi-stage build
├── nginx.conf              # Production nginx config
└── package.json
```

## Game Logic

### Daily Word Selection

```typescript
// Deterministic daily word based on date
function getDailyWord(date: Date = new Date()): string {
  const epoch = new Date('2024-01-01');
  const daysSinceEpoch = Math.floor((date.getTime() - epoch.getTime()) / 86400000);
  return WORD_LIST[daysSinceEpoch % WORD_LIST.length];
}
```

### Letter Evaluation

```typescript
function evaluateGuess(guess: string, answer: string): LetterStatus[] {
  const result: LetterStatus[] = Array(5).fill('absent');
  const answerChars = answer.split('');

  // First pass: correct positions
  guess.split('').forEach((char, i) => {
    if (char === answerChars[i]) {
      result[i] = 'correct';
      answerChars[i] = ''; // Mark as used
    }
  });

  // Second pass: wrong positions
  guess.split('').forEach((char, i) => {
    if (result[i] === 'absent' && answerChars.includes(char)) {
      result[i] = 'present';
      answerChars[answerChars.indexOf(char)] = '';
    }
  });

  return result;
}
```

## Configuration

Environment variables (`.env`):

```env
VITE_APP_TITLE=Wordle Clone
VITE_WORD_LENGTH=5
VITE_MAX_ATTEMPTS=6
VITE_ANALYTICS_ID=
```

## Testing

### Unit Tests (Vitest)

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

### E2E Tests (Playwright)

```bash
# Install browsers
npx playwright install

# Run tests
npm run test:e2e

# Debug mode
npm run test:e2e:debug
```

### Accessibility Tests

```bash
npm run test:a11y
```

## Deployment

### Static Hosting (Vercel/Netlify/Cloudflare Pages)

```bash
# Build
npm run build

# Deploy dist/ folder
```

### Docker (Any Platform)

```dockerfile
# Multi-stage build included
docker build -t wordle-clone .
docker run -p 8080:80 wordle-clone
```

### Kubernetes

```yaml
# Helm chart or K8s manifests can be generated
```

## Accessibility

- Semantic HTML5 elements
- ARIA labels and live regions
- Focus management
- Color contrast (WCAG AA)
- Reduced motion support
- Screen reader announcements
- Keyboard-only navigation

## Performance

- Code splitting with dynamic imports
- Optimized bundle size (< 50KB gzipped)
- Service worker for offline play (PWA ready)
- Efficient re-renders with React.memo

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

GPL-3.0-or-later — see [LICENSE](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.