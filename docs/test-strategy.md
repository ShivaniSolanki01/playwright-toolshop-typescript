# Test Strategy — Toolshop Automation

| Attribute | Details |
|---|---|
| Project | Toolshop E-commerce Automation |
| Author | Shivani Solanki |
| Framework | Playwright with TypeScript |
| CI Platform | GitHub Actions |
| Version | 1.0 |
| Last Updated | 29 December 2026 |

## 1. Purpose

This strategy defines the automated testing approach for validating critical e-commerce workflows, REST API behaviour and cross-browser compatibility within the Toolshop application.

The objective is to deliver maintainable, repeatable and risk-based regression coverage with automated feedback through continuous integration.

## 2. Scope

### In Scope

- Customer authentication and registration
- Product search and product details
- Shopping cart operations and price calculations
- Billing address and payment validation
- End-to-end purchasing and invoice confirmation
- REST API authentication and product validation
- Cross-browser smoke testing
- Continuous integration and failure diagnostics

### Out of Scope

- Production payment processing
- Administrator and mobile application testing
- Performance and load testing
- Penetration testing
- Comprehensive accessibility testing

## 3. Testing Approach

| Test Type | Objective |
|---|---|
| Functional | Verify application behaviour and business rules |
| Positive | Validate successful customer journeys |
| Negative | Verify invalid input and error handling |
| Regression | Identify changes affecting existing functionality |
| Smoke | Validate critical workflows across browsers |
| End-to-End | Verify the complete purchase journey |
| API | Validate responses, authentication and data integrity |
| Data-Driven | Validate multiple datasets through reusable test logic |

## 4. Risk-Based Prioritisation

Test coverage is prioritised according to business impact and the consequences of failure.

| Functional Area | Priority | Key Risk |
|---|---|---|
| Authentication and Registration | High | Customers cannot access or create accounts |
| Shopping Cart | High | Incorrect quantities or pricing |
| Checkout and Payment | High | Unsuccessful purchases or invalid payment acceptance |
| API Authentication | High | Incorrect access to customer information |
| Product Search and Details | Medium | Customers cannot locate or verify products |
| Product API | Medium | Inconsistent catalogue information |

## 5. Test Coverage

The framework contains 24 UI scenarios and 10 API scenarios.

| Test Project | Coverage | Executions |
|---|---|---:|
| Chromium | Full UI regression | 24 |
| Firefox | Critical smoke scenarios | 5 |
| WebKit | Critical smoke scenarios | 5 |
| REST API | Authentication and products | 10 |
| **Total** | | **44** |

### Cross-Browser Strategy

Five business-critical scenarios are tagged with `@smoke` and executed across Chromium, Firefox and WebKit.

- Successful login
- Successful customer registration
- Product search
- Shopping cart quantity update
- Cash on Delivery purchase

### Payment Strategy

Cash on Delivery receives complete end-to-end coverage through order confirmation and invoice generation.

Credit Card, Bank Transfer, Gift Card and Buy Now Pay Later receive targeted business rule and validation coverage, including four data-driven instalment scenarios.

### API Strategy

API testing covers HTTP status codes, response validation, access token extraction, authenticated request chaining, dynamic product IDs, data consistency, search behaviour and price sorting.

## 6. Automation Design

- **Page Object Model** centralises locators and reusable application interactions.
- **Custom fixtures** manage common checkout and payment preconditions.
- **Data-driven testing** reduces repeated test logic.
- **Browser context isolation** provides a fresh browser session for each UI test.
- **Web-first assertions** synchronise test execution with application behaviour.

Each test job uses one worker to reduce concurrent interaction with shared test data.

## 7. Test Environment and Data Management

| Environment | Purpose |
|---|---|
| Public Toolshop | Local execution and 40 public CI executions |
| Isolated Docker environment | Four CI registration executions |
| GitHub-hosted Ubuntu runners | Automated CI execution |

Test credentials are managed through local environment variables and GitHub Actions Secrets.

Customer registration uses dynamically generated test data. Billing and payment datasets are maintained separately from test logic.

Browser isolation does not reset shared backend data. Checkout scenarios therefore verify the expected saved customer profile before entering billing details.

## 8. Continuous Integration Strategy

GitHub Actions executes two independent test jobs on pushes to `main` and manual workflow dispatches.

| Job | Executions |
|---|---:|
| Public UI and API testing | 40 |
| Isolated registration testing | 4 |
| **Total** | **44** |

Pull requests trigger dependency installation and TypeScript validation.

### Isolated Registration Environment

Playwright trace analysis identified a Cloudflare challenge following successful customer registration on GitHub-hosted runners.

An isolated Toolshop deployment was introduced to preserve registration assertions and maintain complete scenario execution.

Docker Compose provisions the Angular frontend, Laravel API, web server and MariaDB database.

QEMU provides ARM64 web server compatibility on AMD64 GitHub runners.

The workflow includes database initialisation, service readiness checks, container diagnostics and automated cleanup.

## 9. Execution Criteria

### Entry Criteria

- TypeScript compilation succeeds.
- Required dependencies and browsers are installed.
- Application environments are accessible.
- Required credentials and test data are available.
- Isolated environment readiness checks succeed.

### Exit Criteria

- All 44 configured test executions are accounted for.
- No unexpected failures remain.
- No tests are skipped.
- Flaky results are reviewed and investigated.
- Critical customer journeys complete successfully.

The preferred quality target is 44 passed, zero failed, zero flaky and zero skipped.

## 10. Reporting and Failure Management

Local execution provides HTML reports, screenshots, videos and Playwright traces.

GitHub Actions generates execution summaries, failed and flaky test details, error locations and container diagnostics.

Failures are investigated and classified according to their root cause:

- Application defects
- Automation issues
- Test data inconsistencies
- Environment and infrastructure failures
- External dependencies

CI allows up to two retries per failed test and reports recovered executions separately as flaky.

## 11. Known Limitations

- Public application availability and shared data may affect execution stability.
- Firefox and WebKit receive targeted smoke coverage.
- Isolated registration testing validates a separate application deployment in CI.
- Container image updates may introduce differences from the public application.
- Complete payment processing is validated through Cash on Delivery only.