# Playwright MCP Project

A modern testing framework project using Playwright with TypeScript support.

## Getting Started

### Prerequisites
- Node.js 16 or higher

### Installation

```bash
npm install
```

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in UI mode (interactive):
```bash
npm run test:ui
```

Run tests with headed browsers:
```bash
npm run test:headed
```

Debug tests:
```bash
npm run test:debug
```

View test report:
```bash
npm run test:report
```

Generate tests with Codegen:
```bash
npm run codegen
```

## Project Structure

```
playwrightMCP/
├── tests/
│   └── amazon.spec.ts          # Amazon navigation test
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## Writing Tests

Tests are located in the `tests/` directory with `.spec.ts` extension.

Example test structure:
```typescript
import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```
