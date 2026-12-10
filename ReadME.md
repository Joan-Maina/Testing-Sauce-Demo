# SauceDemo Checkout Test Automation

## 1. Overview

This project contains an automated end-to-end test suite for the checkout functionality of [SauceDemo](https://www.saucedemo.com/), an online shopping application.

The project uses **Playwright with JavaScript** to validate the customer shopping and checkout experience, including authentication, product selection, cart management, checkout form validation and checkout progression.

The primary objective is to verify that customers can complete the expected shopping journey and that the application enforces mandatory checkout information before allowing progression.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright | Browser automation |
| Playwright Test | Test execution and assertions |
| Chromium | Browser |
| HTML Reporter | Test execution reporting |

## 3. Application Under Test

**Application:** [SauceDemo](https://www.saucedemo.com/)

**Test accounts:**

| Username | Purpose |
|---|---|
| `standard_user` | Standard customer journey and checkout validation |
| `problem_user` | Investigation of unexpected application behaviour |

**Password:** `secret_sauce`

**Test product:** Sauce Labs Backpack

## 4. Test Scope

The automated test suite covers the following functional areas.

### 4.1 Authentication

- Verify successful login using valid credentials.
- Verify navigation to the inventory page.
- Confirm that the inventory page is displayed after authentication.

### 4.2 Product Selection and Shopping Cart

- Locate the Sauce Labs Backpack on the inventory page.
- Add the product to the shopping cart.
- Verify that the cart badge reflects the updated quantity.
- Open the shopping cart.
- Verify the selected product and quantity.

### 4.3 Checkout Journey

- Navigate from the shopping cart to checkout.
- Verify the Checkout: Your Information page.
- Enter valid customer information.
- Submit the checkout information.
- Verify navigation to the Checkout: Overview page.
- Validate the displayed product and order information.

### 4.4 Checkout Form Validation

The checkout information form requires three mandatory fields:

- First Name
- Last Name
- Zip/Postal Code

The following validation scenarios are covered:

| Scenario | Expected behaviour |
|---|---|
| All fields empty | Prevent progression and display a required-field error |
| First Name missing | Prevent progression and display the First Name validation error |
| Last Name missing | Prevent progression and display the Last Name validation error |
| Zip/Postal Code missing | Prevent progression and display the Postal Code validation error |

Each scenario is executed independently to verify that individual mandatory fields are enforced.

### 4.5 Application Behaviour Investigation

The `problem_user` account is used to investigate unexpected behaviour across the shopping and checkout journey.

The investigation covers:

- Product presentation and selection.
- Add-to-cart functionality.
- Shopping cart contents.
- Checkout information entry.
- Checkout progression.
- Product and order information displayed during checkout.

Expected customer behaviour is maintained throughout the tests. Unexpected application behaviour is captured through test failures and diagnostic artifacts.

## 5. Project Structure

```text
saucedemo-playwright/
│
├── tests/
│   └── test.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
│
├── playwright-report/
└── test-results/
```

## 6. Automation Approach

### Test Organisation

Tests are organised into logical functional groups using Playwright's `test.describe()`.

Reusable helper functions are used to reduce duplication and improve maintainability.

These include:

- `login()` – handles customer authentication.
- `addBackpackToCart()` – locates and adds the selected product.
- `proceedToCheckout()` – validates cart contents and navigates to checkout.
- `fillCheckoutInformation()` – enters customer information.
- `verifyCheckoutOverview()` – validates the checkout overview.

### Locator Strategy

The automation primarily uses Playwright's `getByTestId()` and CSS attribute selectors to identify application elements.

Dedicated `data-test` attributes are preferred because they provide readable and relatively stable locators.

Product-specific locators are scoped to the relevant inventory item to ensure that interactions target the intended product.

### Assertions

Assertions are included throughout the customer journey to validate:

- Successful authentication.
- Page navigation and page headings.
- Product visibility.
- Shopping cart quantity.
- Checkout form validation messages.
- Checkout progression.
- Product information displayed during checkout.

This approach verifies intermediate customer outcomes rather than relying exclusively on final-page assertions.

### Test Isolation

Each test runs with an independent Playwright browser context by default.

This helps prevent cookies, session information and cart state from one test affecting another.

## 7. Installation and Configuration

### Prerequisites

- Node.js
- npm
- Internet connection

### Install dependencies

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd saucedemo-playwright
```

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

## 8. Running the Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests using Playwright UI mode:

```bash
npx playwright test --ui
```

Run the successful checkout journey:

```bash
npx playwright test -g "Successful checkout journey"
```

Run checkout validation tests:

```bash
npx playwright test -g "Checkout form validation"
```

Run the problem user investigation:

```bash
npx playwright test -g "Problem user checkout investigation"
```

## 9. Test Reporting and Diagnostics

The project uses Playwright's HTML reporter to provide an overview of test execution.

The configuration also captures diagnostic evidence for failed tests.

### HTML Report

The `playwright-report/` directory contains the generated HTML test report.

To view the report:

```bash
npx playwright show-report
```

### Test Results

The `test-results/` directory stores diagnostic artifacts, including:

- Screenshots of failed tests.
- Playwright execution traces.
- Video recordings of failed test executions.

These artifacts support failure analysis and help distinguish automation issues from application defects.

## 10. Future Test Enhancements

Potential areas for extending the test suite include:

- Invalid and whitespace-only checkout inputs.
- Additional postal code boundary and format validation.
- Completing the checkout journey through order confirmation.
- Checkout cancellation and navigation behaviour.
- Repeated form submissions.
- Additional browser and viewport coverage.
- Regression coverage across other SauceDemo user accounts.
- API-level validation of relevant checkout operations.

## 11. Project Objective

The project demonstrates an end-to-end functional testing approach focused on customer experience, checkout validation and application reliability.

The automation aims to provide repeatable test execution, meaningful assertions and actionable diagnostic evidence to support quality assurance and defect investigation.