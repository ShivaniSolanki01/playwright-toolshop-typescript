# Test Strategy

## 1. Objective

Validate the functionality, reliability, data integrity and cross-browser compatibility of the Toolshop e-commerce application through automated UI and REST API testing.

## 2. Application Under Test

| Item | Details |
|------|---------|
| Application | Practice Software Testing (Toolshop) |
| Application URL | https://practicesoftwaretesting.com |
| API Base URL | https://api.practicesoftwaretesting.com |
| Application Type | E-commerce web application |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Browser Engines | Chromium, Firefox and WebKit |
| Test Environment | Public demo environment |

## 3. Test Scope

### 3.1 UI Testing

| Module | Coverage | Test Cases |
|--------|----------|-----------:|
| Login | Valid, invalid and empty credentials | 3 |
| Registration | Successful registration and duplicate email validation | 2 |
| Inventory | Product search and case sensitivity | 4 |
| Product | Product details verification | 1 |
| Cart | Quantity updates, product removal and price calculations | 3 |
| Checkout | Billing validation and end-to-end purchase | 2 |
| Payment | Payment method selection and validation | 9 |
| **Total** | | **24** |

### 3.2 API Testing

| Module | Coverage | Test Cases |
|--------|----------|-----------:|
| Authentication | Valid login, token validation and customer identity | 1 |
| Authentication | Invalid and missing credentials | 2 |
| Authentication | Unauthenticated profile access | 1 |
| Products | Response structure, pagination and data integrity | 1 |
| Products | Dynamic product retrieval and consistency | 1 |
| Products | Non-existent product handling | 1 |
| Products | Successful and unsuccessful product searches | 2 |
| Products | Ascending price sorting | 1 |
| **Total** | | **10** |

### 3.3 Overall Coverage

| Testing Area | Unique Test Cases |
|--------------|------------------:|
| UI Testing | 24 |
| API Testing | 10 |
| **Total** | **34** |

## 4. Testing Approach

| Testing Type | Purpose |
|--------------|---------|
| Functional Testing | Verify expected application behaviour |
| Positive Testing | Validate successful customer journeys |
| Negative Testing | Verify invalid inputs and error handling |
| Smoke Testing | Validate critical business functionality |
| Regression Testing | Identify issues introduced by application changes |
| End-to-End Testing | Validate the complete purchase journey |
| Cross-Browser Testing | Verify browser compatibility |
| API Testing | Validate REST endpoints and response behaviour |
| Data-Driven Testing | Validate multiple input combinations |
| Data Integrity Testing | Verify consistency between related API responses |

## 5. Cross-Browser Testing Strategy

A risk-based approach prioritises critical customer journeys across multiple browser engines while managing execution time.

### Browser Execution Matrix

| Browser Engine | Suite | Executions |
|----------------|-------|-----------:|
| Chromium | Full Regression | 24 |
| Firefox | Smoke | 5 |
| WebKit | Smoke | 5 |
| **Total** | | **34** |

### Smoke Test Selection

| Scenario | Business Risk | Priority |
|----------|---------------|----------|
| Successful login | Customers cannot access their accounts | High |
| Customer registration | New customers cannot create accounts | High |
| Product search | Customers cannot locate products | High |
| Shopping cart | Customers cannot add or update products | High |
| End-to-end purchase | Customers cannot complete purchases | Critical |

Smoke tests are identified using the `@smoke` tag and executed through Playwright project-level filtering.

## 6. API Testing Strategy

API testing validates backend functionality independently of the user interface using Playwright's APIRequestContext.

### Authentication Validation

- Verify successful authentication using valid credentials.
- Validate the access token, token type and expiry.
- Retrieve the authenticated customer profile using a bearer token.
- Verify that the returned customer identity matches the authenticated account.
- Validate rejection of invalid and missing credentials.
- Verify that unauthenticated requests cannot retrieve customer profile information.

### Product Validation

- Validate HTTP status codes and JSON response structures.
- Verify pagination metadata.
- Validate product identifiers, names and prices.
- Check for duplicate product IDs within the returned page.
- Retrieve product details using dynamically obtained IDs.
- Verify consistency between product list and detail responses.
- Validate error handling for non-existent products.
- Verify product search and empty search results.
- Validate ascending price sorting.

### HTTP Response Validation

| Status Code | Expected Behaviour |
|-------------|--------------------|
| 200 OK | Successful request |
| 401 Unauthorized | Invalid or missing authentication |
| 404 Not Found | Requested product does not exist |

API assertions are based on the documented API contract and verified application behaviour.

## 7. Automation Framework

The automation framework follows these design principles:

- Page Object Model for reusable UI interactions.
- Custom fixtures for shared test preconditions.
- Centralised test data management.
- Dynamic registration data generation.
- Environment variables for authentication credentials.
- Parameterised tests for payment instalments.
- Web-first assertions and automatic waiting.
- Fresh browser contexts for individual UI tests.
- Independent API request contexts for API tests.
- Reusable API request functions.
- TypeScript interfaces and runtime response validation.

## 8. Test Data Management

- Authentication credentials are stored in local environment variables.
- GitHub Actions Secrets provide credentials during CI execution.
- Registration tests generate unique customer email addresses.
- Billing and payment data are maintained separately from test scripts.
- Payment validation uses synthetic test data.
- Product identifiers are retrieved dynamically from API responses.
- Authentication tokens are generated during test execution.
- Sensitive credentials and authentication tokens are excluded from application-level console logging.

Browser and API request contexts are isolated between tests. Server-side customer data remains shared within the demo environment.

## 9. Test Execution

Tests run sequentially using a single worker to reduce concurrent interactions with the shared demo environment.

### Execution Matrix

| Test Suite | Executions |
|------------|-----------:|
| Chromium Regression | 24 |
| Firefox Smoke | 5 |
| WebKit Smoke | 5 |
| Authentication API | 4 |
| Products API | 6 |
| **Total** | **44** |

### Complete UI and API Execution

```bash
npx playwright test
```

### Cross-Browser UI Execution

```bash
npx playwright test --project=ui --project=firefox --project=webkit
```

### API Execution

```bash
npx playwright test --project=api
```

### Smoke Testing

```bash
npx playwright test --project=ui --project=firefox --project=webkit --grep "@smoke"
```

### Repeat Execution for Stability Testing

```bash
npx playwright test --project=api --repeat-each=3
```

### TypeScript Validation

```bash
npx tsc --noEmit
```

## 10. Continuous Integration

GitHub Actions is configured to support automated test execution.

| Trigger | Validation |
|---------|------------|
| Push to main | TypeScript checks, UI and API tests |
| Pull request | TypeScript checks |
| Manual execution | TypeScript checks, UI and API tests |

Failed tests are retried up to two times in CI to support investigation of intermittent failures.

Local execution uses no automatic retries.

Tests passing only after a retry are reviewed for potential instability.

## 11. Test Evidence and Reporting

The following evidence supports test investigation:

- Consolidated HTML execution reports
- Screenshots of failed UI tests
- Video recordings of failed UI tests
- Playwright traces for failed UI tests
- API assertion failures
- Error messages and execution logs
- Browser-specific execution results

HTML reports can be viewed using:

```bash
npx playwright show-report
```

Test evidence should be reviewed for sensitive information before being shared publicly.

## 12. Defect Management

Failed tests are investigated using execution reports, screenshots, videos, traces and API responses.

Failures are classified into the following categories:

- Application defects
- Automation script issues
- Test data issues
- Environment or network issues
- Browser compatibility issues
- API contract discrepancies

Confirmed application defects should include:

- Defect summary
- Steps to reproduce
- Expected result
- Actual result
- Browser or API endpoint details
- Severity and priority
- Supporting evidence

## 13. Entry and Exit Criteria

### Entry Criteria

- Application and API endpoints are accessible.
- Required dependencies and browsers are installed.
- Test credentials are configured.
- Required test data is available.
- TypeScript compilation succeeds.

### Exit Criteria

- All planned test executions have been completed.
- Critical customer journeys pass across configured browser engines.
- API responses satisfy the defined validation criteria.
- Test failures and intermittent results have been investigated.
- No unresolved critical defects remain within the tested scope.
- Test execution reports are available for review.

## 14. Risks and Mitigation

| Risk | Mitigation |
|------|------------|
| Shared demo environment | Sequential test execution |
| Duplicate registration data | Dynamic email generation |
| Delayed application responses | Web-first assertions and automatic waiting |
| Saved profile overwriting billing details | Wait for the saved profile before entering billing information |
| Browser-specific behaviour | Cross-browser smoke testing |
| Credential exposure | Environment variables and GitHub Actions Secrets |
| Changing product identifiers | Dynamic API request chaining |
| Inconsistent API responses | Runtime response and data integrity validation |
| Intermittent test failures | Repeat execution and trace investigation |

## 15. Out of Scope

- Performance and load testing
- Penetration testing
- Native mobile application testing
- Real payment transactions
- Exhaustive browser and operating system combinations
- Full API endpoint coverage