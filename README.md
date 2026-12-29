# Toolshop Test Automation Framework

[![Playwright UI and API Tests](https://github.com/ShivaniSolanki01/playwright-toolshop-typescript/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/ShivaniSolanki01/playwright-toolshop-typescript/actions/workflows/playwright.yml)

An automated UI and REST API testing framework built with **Playwright and TypeScript** for the [Practice Software Testing – Toolshop](https://practicesoftwaretesting.com/) e-commerce application.

The framework covers critical customer journeys, API validation, cross-browser compatibility and continuous integration through GitHub Actions.

## Key Features

- Page Object Model (POM) and reusable custom fixtures
- Positive, negative, regression and end-to-end testing
- Data-driven payment validation and dynamic customer registration
- REST API testing with authentication and request chaining
- Cross-browser smoke testing across Chromium, Firefox and WebKit
- Environment-based credential management
- Docker-based isolated testing with QEMU compatibility
- Automated CI execution, reporting and failure diagnostics

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API test automation |
| TypeScript | Test development and type safety |
| Node.js and npm | Runtime and dependency management |
| GitHub Actions | Continuous integration |
| Docker Compose | Isolated test environment |
| QEMU | ARM64 container compatibility on AMD64 runners |

## Test Coverage

The framework contains **34 distinct scenarios and 44 test executions**.

| Module | Scenarios |
|---|---:|
| Login | 3 |
| Customer Registration | 2 |
| Product Search | 4 |
| Product Details | 1 |
| Shopping Cart | 3 |
| Checkout | 2 |
| Payment | 9 |
| Authentication API | 4 |
| Products API | 6 |
| **Total** | **34** |

### Execution Matrix

| Test Project | Scope | Executions |
|---|---|---:|
| Chromium | Full UI regression | 24 |
| Firefox | Smoke testing | 5 |
| WebKit | Smoke testing | 5 |
| REST API | API regression | 10 |
| **Total** | | **44** |

Five critical scenarios are tagged with `@smoke` and executed across all three browser engines.

Payment coverage includes Cash on Delivery, Credit Card, Bank Transfer, Buy Now Pay Later and Gift Card validation.

## Project Structure

```text
playwright-toolshop-typescript/
├── .github/workflows/   # GitHub Actions CI
├── api-tests/           # REST API tests
├── docs/                # Test strategy
├── fixtures/            # Reusable test setup
├── pages/               # Page Object Model
├── test-data/           # Test data and generators
├── tests/               # UI test specifications
├── .env.example         # Environment variable template
├── playwright.config.ts # Playwright configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

```bash
git clone https://github.com/ShivaniSolanki01/playwright-toolshop-typescript.git
cd playwright-toolshop-typescript
npm ci
npx playwright install chromium firefox webkit
```

### Environment Configuration

Create a `.env` file in the project root using `.env.example` as a template.

```env
TEST_USER_EMAIL=your_test_email
TEST_USER_PASSWORD=your_test_password
```

Use a valid Toolshop test account with a saved billing profile matching the expected checkout test data.

The `.env` file is excluded from version control.

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all 44 test executions |
| `npm run typecheck` | Validate TypeScript compilation |
| `npm run test:smoke` | Run 15 cross-browser smoke executions |
| `npm test -- --project=ui` | Run Chromium regression tests |
| `npm test -- --project=api` | Run API tests |
| `npm test -- --project=firefox` | Run Firefox smoke tests |
| `npm test -- --project=webkit` | Run WebKit smoke tests |
| `npm test -- --last-failed` | Rerun failed tests |
| `npx playwright show-report` | Open the HTML report |

## Continuous Integration

GitHub Actions executes the full test suite on pushes to `main` and manual workflow dispatches. Pull requests trigger dependency installation and TypeScript validation.

The CI workflow uses two independent jobs.

| Job | Environment | Executions |
|---|---|---:|
| Public | Public Toolshop UI and REST API | 40 |
| Registration | Isolated Docker environment | 4 |
| **Total** | | **44** |

Customer registration runs in an isolated Toolshop environment following a Cloudflare challenge encountered on GitHub-hosted runners.

Docker Compose provisions the application and database. QEMU enables ARM64 web server compatibility on AMD64 runners. The workflow validates service readiness and removes temporary containers after execution.

Standard local execution requires no Docker installation.

### GitHub Actions Secrets

- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

## Reporting and Diagnostics

- Local HTML reports, screenshots, videos and Playwright traces
- GitHub Actions execution summaries
- Failed and flaky test identification
- Container startup and failure diagnostics

## Verified Results

| Environment | Passed | Failed | Flaky | Skipped |
|---|---:|---:|---:|---:|
| Local | 44 | 0 | 0 | 0 |
| GitHub Actions | 44 | 0 | 0 | 0 |

Verified during GitHub Actions workflow #10 on 29 December 2026.

## Documentation

- [Test Strategy](docs/test-strategy.md)
- [GitHub Actions Workflow](.github/workflows/playwright.yml)
- [Toolshop Application](https://practicesoftwaretesting.com/)
- [Official Toolshop Repository](https://github.com/testsmith-io/practice-software-testing)

## Author

**Shivani Solanki**

QA Automation | Functional Testing | API Testing

[GitHub Profile](https://github.com/ShivaniSolanki01)