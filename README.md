# Playwright Automation Framework

[![Playwright Regression Tests](https://github.com/malkimaduka/PlaywrightAutomationFramework/actions/workflows/playwright.yml/badge.svg)](https://github.com/malkimaduka/PlaywrightAutomationFramework/actions/workflows/playwright.yml)

## Overview

An end-to-end web test automation framework developed using
Playwright and TypeScript to validate core e-commerce
functionalities.

The framework follows the Page Object Model (POM) design
pattern, with reusable page methods, separate test data
management, strongly typed interfaces, and automated
regression execution through GitHub Actions.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Faker.js
- dotenv
- Git and GitHub
- GitHub Actions
- Playwright HTML Reporter

## Framework Features

- Page Object Model (POM)
- Reusable page objects and verification methods
- TypeScript interfaces for test data
- Separation of test logic and test data
- Dynamic test data generation using Faker.js
- Secure credential management using environment variables
- Automated regression testing
- GitHub Actions CI integration
- HTML test reporting
- Manual and automated workflow execution

## Test Scenarios

| Test Scenario            | Description                                                                    |
| ------------------------ | ------------------------------------------------------------------------------ |
| User Registration        | Verify new customer account creation                                           |
| User Login               | Verify existing customer login                                                 |
| Add to Cart and Checkout | Verify product details, cart totals, delivery address and shipping information |

## Project Structure

```text
PlaywrightAutomationFramework/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── data/
│   ├── customerinfo.data.ts
│   ├── order.data.ts
│   └── user.data.ts
├── pages/
│   ├── CreateAnAccountPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── MyAccountPage.ts
│   ├── OrderPage.ts
│   └── WomenPage.ts
├── tests/
│   ├── addToCart.spec.ts
│   ├── createAccount.spec.ts
│   └── login.spec.ts
├── types/
│   ├── customerinfo.type.ts
│   ├── order.type.ts
│   └── user.type.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Prerequisites

- Node.js
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/malkimaduka/PlaywrightAutomationFramework.git
```

Navigate to the project directory:

```bash
cd PlaywrightAutomationFramework
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root directory.

```env
EMAIL=your_test_email
PASSWORD=your_test_password
```

Use valid credentials for an existing test account.

The `.env` file is excluded from version control to
protect sensitive information.

GitHub Actions uses repository secrets named `EMAIL`
and `PASSWORD` for CI execution.

## Test Execution

Run the complete regression test suite:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run login tests:

```bash
npx playwright test tests/login.spec.ts
```

Run registration tests:

```bash
npx playwright test tests/createAccount.spec.ts
```

Run add-to-cart tests:

```bash
npx playwright test tests/addToCart.spec.ts
```

Run tests using Playwright UI mode:

```bash
npx playwright test --ui
```

## Test Reporting

Generate and view the Playwright HTML report:

```bash
npx playwright show-report
```

The report provides test execution results, execution
duration, test steps, and available failure diagnostics.

## Continuous Integration

The framework is integrated with GitHub Actions to
automatically execute regression tests.

The workflow supports:

- Execution on pushes to main or master
- Execution on pull requests
- Manual execution using workflow_dispatch
- Automated dependency installation
- Playwright browser installation
- Secure credential management
- Automated regression test execution
- HTML report upload as a workflow artifact

Test reports can be downloaded from the Artifacts
section of the corresponding GitHub Actions workflow run.

## Design Principles

- Maintainability
- Reusability
- Separation of concerns
- Test independence
- Secure configuration management
- Readable and scalable automation code

## Future Enhancements

- Smoke and regression test tagging
- Expanded cross-browser test coverage
- Allure reporting integration
- Scheduled regression execution
- Expanded negative test coverage

## Author

**Malki Maduka**

ISTQB-Certified Software Quality Engineer

Experienced in manual testing, UI automation, API testing,
regression testing, and CI/CD integration.

GitHub: https://github.com/malkimaduka
