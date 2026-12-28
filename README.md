# Toolshop | Playwright TypeScript Automation

An end-to-end UI and REST API test automation framework built with Playwright and TypeScript for the [Practice Software Testing](https://practicesoftwaretesting.com) e-commerce application.

This project demonstrates maintainable automation framework design, risk-based cross-browser testing, API validation and continuous integration.

## Project Highlights

- 34 unique automated test cases
- 44 test executions across UI and API testing
- Cross-browser testing with Chromium, Firefox and WebKit
- End-to-end purchase journey from product selection to order confirmation
- Page Object Model (POM) and custom Playwright fixtures
- Data-driven, positive and negative testing
- REST API testing with bearer token authentication
- Dynamic request chaining and data integrity validation
- Environment-based credential management
- Automated reporting and failure evidence
- GitHub Actions workflow for continuous integration

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Playwright | UI and API automation |
| TypeScript | Test development and type safety |
| Node.js | Runtime environment |
| npm | Dependency management and execution scripts |
| GitHub Actions | Continuous integration |
| Playwright HTML Report | Local test reporting |

## Test Execution Summary

### Latest Local Execution

| Test Suite | Executions | Passed | Failed |
|------------|-----------:|-------:|-------:|
| Chromium Regression | 24 | 24 | 0 |
| Firefox Smoke | 5 | 5 | 0 |
| WebKit Smoke | 5 | 5 | 0 |
| Authentication API | 4 | 4 | 0 |
| Products API | 6 | 6 | 0 |
| **Total** | **44** | **44** | **0** |

**Pass rate: 100%**

## UI Test Coverage

| Module | Test Scenarios | Tests |
|--------|----------------|------:|
| Login | Valid login, invalid credentials and required fields | 3 |
| Registration | Successful registration and duplicate email validation | 2 |
| Inventory | Product search, full-name search, case-insensitive search and no results | 4 |
| Product | Product details verification | 1 |
| Cart | Quantity updates, product removal and price calculations | 3 |
| Checkout | Missing postal code and successful end-to-end purchase | 2 |
| Payment | Payment method selection and validation | 9 |
| **Total** | | **24** |

## API Test Coverage

API tests use Playwright's built-in `APIRequestContext` to validate REST endpoints independently of browser execution.

| Endpoint | Method | Validation |
|----------|--------|------------|
| `/users/login` and `/users/me` | POST, GET | Authentication token and customer identity |
| `/users/login` | POST | Invalid credentials |
| `/users/login` | POST | Missing credentials |
| `/users/me` | GET | Unauthenticated access |
| `/products` | GET | Response structure, pagination and unique product IDs |
| `/products/{id}` | GET | Dynamic product retrieval and data consistency |
| `/products/{id}` | GET | Non-existent product handling |
| `/products/search` | GET | Successful product search |
| `/products/search` | GET | Empty search results |
| `/products` | GET | Ascending price sorting |

**Total API test cases: 10**

### API Testing Techniques

- HTTP status code validation
- JSON response structure and data type validation
- Bearer token authentication
- Dynamic request chaining
- Positive and negative testing
- Data integrity and consistency checks
- Query parameter validation
- Business rule validation

## Cross-Browser Testing

A risk-based approach balances browser compatibility coverage and execution time.

The full regression suite runs on Chromium, while five business-critical customer journeys run across all three browser engines.

| Browser Engine | Test Suite | Executions |
|----------------|------------|-----------:|
| Chromium | Full Regression | 24 |
| Firefox | Smoke | 5 |
| WebKit | Smoke | 5 |
| **Total** | | **34** |

### Smoke Test Coverage

The following scenarios are tagged with `@smoke`:

- Successful customer login
- Successful customer registration
- Product search
- Add product to cart and update quantity
- Complete purchase using Cash on Delivery

Playwright projects and test tags enable targeted cross-browser execution without duplicating test scripts.

## End-to-End Purchase Journey

The primary end-to-end test validates the complete customer purchase journey.

1. Select a product.
2. Add the product to the shopping cart.
3. Verify cart contents.
4. Sign in with a registered customer account.
5. Enter billing details and verify automatic address lookup.
6. Select Cash on Delivery.
7. Verify successful payment.
8. Confirm the order.
9. Verify order confirmation and the dynamically generated invoice number.

## Payment Method Coverage

| Payment Method | Validation |
|----------------|------------|
| Cash on Delivery | Successful payment and order confirmation |
| Credit Card | Invalid card number and expired card |
| Bank Transfer | Missing account number |
| Buy Now Pay Later | 3, 6, 9 and 12-month instalment options |
| Gift Card | Missing validation code |

The suite also verifies that users cannot proceed without selecting a payment method.

## Project Structure

```text
Playwright.Toolshop.TypeScript/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── api-tests/
│   ├── auth.api.spec.ts
│   └── products.api.spec.ts
├── docs/
│   └── test-strategy.md
├── fixtures/
│   └── checkout.fixture.ts
├── pages/
│   ├── cart.page.ts
│   ├── checkout.page.ts
│   ├── inventory.page.ts
│   ├── login.page.ts
│   ├── order.complete.page.ts
│   ├── payment.page.ts
│   ├── product.page.ts
│   └── register.page.ts
├── test-data/
│   ├── checkout-data.ts
│   ├── registration-data.ts
│   └── users.ts
├── tests/
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── inventory.spec.ts
│   ├── login.spec.ts
│   ├── payment.spec.ts
│   ├── product.spec.ts
│   └── register.spec.ts
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Framework Design

### Page Object Model

Page classes encapsulate locators and reusable user interactions, improving test readability and maintainability.

### Custom Fixtures

Shared checkout and payment preconditions are managed through custom Playwright fixtures. Each UI test receives a fresh browser context to support test independence.

### Test Data Management

Test data is separated from test logic. Registration tests generate unique customer details dynamically, while valid customer credentials are managed through environment variables.

### Data-Driven Testing

Parameterised payment tests validate multiple instalment options using reusable test logic.

### API Automation

Reusable request functions, TypeScript interfaces and runtime assertions validate API response structures and business behaviour.

Authentication tokens and product identifiers are retrieved dynamically and reused within individual test scenarios.

### Test Reliability

The framework uses Playwright's automatic waiting, web-first assertions and user-facing locators.

Tests run sequentially to reduce concurrent interactions with the shared demo environment.

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/solankishivani88-sketch/playwright-toolshop-typescript.git
cd playwright-toolshop-typescript
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

```bash
npx playwright install chromium firefox webkit
```

### 4. Configure environment variables

Copy `.env.example` to `.env`.

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux**

```bash
cp .env.example .env
```

Provide valid Toolshop demo customer credentials in the `.env` file.

```env
TEST_USER_EMAIL=your_test_email
TEST_USER_PASSWORD=your_test_password
```

Checkout tests expect a customer account with the saved billing profile defined in `test-data/checkout-data.ts`.

The `.env` file is excluded from version control.

## Running Tests

The project includes reusable npm scripts for test execution, debugging and reporting.

| Command | Description | Executions |
|---------|-------------|-----------:|
| `npm test` | Complete UI and API suite | 44 |
| `npm run test:ui` | Cross-browser UI suite | 34 |
| `npm run test:api` | API tests | 10 |
| `npm run test:smoke` | Cross-browser smoke tests | 15 |
| `npm run test:chromium` | Chromium regression suite | 24 |
| `npm run test:firefox` | Firefox smoke tests | 5 |
| `npm run test:webkit` | WebKit smoke tests | 5 |
| `npm run test:headed` | Chromium tests in headed mode | 24 |
| `npm run test:debug` | Debug Chromium tests | — |
| `npm run typecheck` | TypeScript compilation checks | — |
| `npm run report` | Open the HTML report | — |

### Run the complete test suite

```bash
npm test
```

### Run a specific UI test file

```bash
npm run test:chromium -- tests/payment.spec.ts
```

### Run authentication API tests

```bash
npm run test:api -- api-tests/auth.api.spec.ts
```

### Run product API tests

```bash
npm run test:api -- api-tests/products.api.spec.ts
```

### Repeat tests to check stability

```bash
npm run test:api -- --repeat-each=3
```

### List available tests without executing them

```bash
npm test -- --list
```

### Verify TypeScript compilation

```bash
npm run typecheck
```

## Test Reporting

### Local Reporting

Open the consolidated Playwright HTML report after test execution.

```bash
npm run report
```

The framework captures the following evidence for failed UI tests:

- Screenshots
- Video recordings
- Playwright traces
- Error details and assertion failures

API test results and assertion failures are included in the consolidated HTML report.

### GitHub Actions Reporting

The CI workflow generates a test execution summary containing:

- Passed tests
- Failed tests
- Flaky tests
- Skipped tests
- Total test executions

Summary statistics are extracted from the Playwright JSON report and displayed directly in the GitHub Actions job summary.

Detailed HTML reports, screenshots, videos and traces are excluded from automatic GitHub artefact uploads to reduce the risk of exposing sensitive test data.

## Continuous Integration

The GitHub Actions workflow is defined in [playwright.yml](.github/workflows/playwright.yml).

### Workflow Triggers

| Trigger | Execution |
|---------|-----------|
| Push to main | TypeScript checks and complete UI and API suite |
| Pull request to main | TypeScript checks |
| Manual execution | TypeScript checks and complete UI and API suite |

### CI Workflow

1. Checkout the repository.
2. Configure Node.js.
3. Install project dependencies using `npm ci`.
4. Validate TypeScript compilation.
5. Install Chromium, Firefox and WebKit.
6. Execute UI and API tests.
7. Generate the GitHub Actions test summary.

The workflow uses read-only repository contents permissions and supplies test credentials through GitHub Actions Secrets.

### Required GitHub Secrets

| Secret | Purpose |
|--------|---------|
| `TEST_USER_EMAIL` | Demo customer email address |
| `TEST_USER_PASSWORD` | Demo customer password |

## Test Strategy

The detailed test scope, risk assessment, execution approach, test data management and entry and exit criteria are documented in the [Test Strategy](docs/test-strategy.md).

## Application References

- [Toolshop Application](https://practicesoftwaretesting.com)
- [API Documentation](https://api.practicesoftwaretesting.com/api/documentation)
- [Playwright Documentation](https://playwright.dev)

## Future Enhancements

- Mobile viewport testing
- Accessibility testing
- Additional API boundary and negative test scenarios

## Author

**Shivani Solanki**

QA Test Analyst | Test Automation

[GitHub](https://github.com/solankishivani88-sketch)