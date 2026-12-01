# Credo SauceDemo Playwright Framework

A TypeScript + Playwright end-to-end automation framework for the public SauceDemo storefront. The project combines reusable page objects and fixtures with test tagging, failure artifacts, GitHub Actions, and GitHub Copilot agent instructions for AI-assisted test planning and generation.

> The Copilot agents are developer-assistance workflows. They do not run automatically as part of the Playwright test command or GitHub Actions pipeline.

## Tech stack

- Playwright Test
- TypeScript
- Page Object Model (POM)
- Custom Playwright fixtures
- Test data separation
- Smoke and regression tagging
- HTML report, screenshot, video and trace on failure
- GitHub Actions CI
- GitHub Copilot agent definitions under `.github/agents/`

## Project structure

```text
.
├── .github/
│   ├── agents/                 # Copilot planner, generator and healer guidance
│   └── workflows/              # CI workflows
├── docs/                       # AI terminology and archived prompt notes
├── src/
│   ├── fixtures/               # Shared Playwright fixtures
│   ├── pages/                  # Page Object classes
│   └── test-data/              # Test accounts and checkout data
├── test-plans/                 # Human-readable test plan
├── tests/                      # Executable Playwright specs
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Prerequisites

- Node.js 20 or later
- npm

## Setup

```bash
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` if you want to override the base URL or public demo credentials. The configuration reads environment variables from the shell; it does not automatically load `.env`. To use `.env`, export its values in your terminal or add a dotenv setup intentionally.

PowerShell example:

```powershell
$env:SAUCEDEMO_BASE_URL="https://www.saucedemo.com"
$env:SAUCEDEMO_USERNAME="standard_user"
$env:SAUCEDEMO_PASSWORD="secret_sauce"
```

## Run tests

| Command | Purpose |
|---|---|
| `npm test` | Run the full suite |
| `npm run test:smoke` | Run tests tagged `@smoke` |
| `npm run test:regression` | Run tests tagged `@regression` |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:chromium` | Run Chromium project only |
| `npm run test:debug` | Open Playwright Inspector |
| `npm run report` | Open the latest HTML report |

## Framework design

- Tests import `test` and `expect` from `src/fixtures/test.fixture.ts`.
- The fixture creates page objects and provides them to each test.
- Page classes contain locators and user-facing page actions.
- Test data is stored separately in `src/test-data/users.ts`.
- `baseURL` is configured once; page objects navigate using relative paths.
- Tests are isolated by Playwright's per-test browser context.

## Failure debugging

On failure, Playwright retains a screenshot, video and trace. Run:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

The HTML report is written to `playwright-report/` and raw test artifacts to `test-results/`.

## CI/CD

The GitHub Actions workflow runs the suite on pushes and pull requests targeting `main` or `master`, then uploads the HTML report and test results as artifacts. The CI configuration uses one retry and two workers to balance stability and execution time.

## AI-assisted workflows

The `.github/agents/` directory contains Copilot agent instructions:

1. **Planner** – explores the application and drafts a human-readable test plan.
2. **Generator** – uses the plan to draft Playwright test files.
3. **Healer** – investigates failures and recommends code changes.

Treat generated tests and proposed fixes as code-review items. Verify that assertions still validate the intended product behavior; do not change expected results simply to make a test pass.

## Current coverage

The current suite includes login success and validation, locked-out user behavior, inventory sorting, cart add/remove, successful checkout and required-field validation. See `test-plans/saucedemo-test-plan.md` for the scenario list.

## Notes and limitations

- SauceDemo is a public demo application; its behavior, data and availability can change.
- The framework currently configures Chromium by default. Firefox and WebKit can be added as separate Playwright projects when those browsers are installed and included in CI.
- AI agents require a compatible GitHub Copilot setup and their configured tools; they are not part of ordinary test execution.
