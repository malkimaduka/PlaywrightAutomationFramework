# Playwright Automation Framework

[![Playwright Tests](https://github.com/malkimaduka/PlaywrightAutomationFramework/actions/workflows/playwright.yml/badge.svg)](https://github.com/malkimaduka/PlaywrightAutomationFramework/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Testing-2EAD33)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)
![Allure](https://img.shields.io/badge/Allure-Reporting-purple)

**[Live Allure Report](https://malkimaduka.github.io/PlaywrightAutomationFramework/)** | **[GitHub Actions](https://github.com/malkimaduka/PlaywrightAutomationFramework/actions)**

## Overview

An end-to-end web test automation framework built with Playwright and TypeScript to validate core e-commerce workflows across Chromium, Firefox and WebKit.

The framework demonstrates maintainable test architecture, reusable page objects, custom fixtures, typed test data, authentication state reuse, automated quality gates, configurable CI execution and advanced test reporting.

## Key Features

- Page Object Model (POM) and reusable verification methods
- Custom Playwright fixtures for page object management
- Strongly typed interfaces and centralized environment configuration
- Dynamic customer data generation using Faker.js
- Positive and negative authentication testing
- Authentication state reuse for authenticated scenarios
- Shopping cart cleanup before and after checkout tests
- Smoke and regression test suites
- Cross-browser execution across Chromium, Firefox and WebKit
- ESLint, Prettier and TypeScript quality gates
- Playwright HTML, JUnit XML and Allure reporting
- Custom test steps and failure diagnostics
- Dynamic GitHub Actions execution summaries
- Sanitized public Allure reporting via GitHub Pages
- Historical trends, environment metadata and build tracking

## Technology Stack

| Category        | Technologies                          |
| --------------- | ------------------------------------- |
| Test automation | Playwright                            |
| Language        | TypeScript                            |
| Runtime         | Node.js 22                            |
| Test data       | Faker.js, TypeScript interfaces       |
| Configuration   | dotenv, environment variables         |
| Code quality    | ESLint, Prettier, TypeScript compiler |
| CI/CD           | GitHub Actions                        |
| Reporting       | Playwright HTML, JUnit XML, Allure    |
| Report hosting  | GitHub Pages                          |
| Version control | Git, GitHub                           |

## Framework Architecture

```mermaid
flowchart TD
    A[Test Specifications] --> B[Custom Fixtures]
    B --> C[Page Objects]
    A --> D[Test Data and Types]
    D --> E[Environment Configuration]
    C --> F[Playwright Browser Context]
    F --> G[Chromium / Firefox / WebKit]
    G --> H[Test Results]
    H --> I[HTML / JUnit / Allure]
    H --> J[GitHub Actions Summary]
    I --> K[Sanitized Public Allure Report]
    K --> L[GitHub Pages]
```

## Test Coverage

| Scenario                              | Type       | Suite             |
| ------------------------------------- | ---------- | ----------------- |
| Successful user login                 | Positive   | Smoke, Regression |
| Login with invalid password           | Negative   | Regression        |
| Login with empty password             | Negative   | Regression        |
| Login with empty email                | Negative   | Regression        |
| Login with unregistered email         | Negative   | Regression        |
| Successful account creation           | Positive   | Regression        |
| Add to cart and checkout verification | End-to-end | Smoke, Regression |

The checkout scenario validates product details, cart totals, delivery address and shipping information.

The full cross-browser regression suite comprises seven functional scenarios across three browsers, plus one authentication setup execution (22 executions in total). The full smoke suite comprises two scenarios across three browsers, plus authentication setup (7 executions).

## Project Structure

```text
PlaywrightAutomationFramework/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── config/
│   └── env.config.ts
├── data/
│   ├── customerinfo.data.ts
│   ├── order.data.ts
│   └── user.data.ts
├── fixtures/
│   └── test.fixture.ts
├── pages/
│   ├── CreateAnAccountPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── MyAccountPage.ts
│   ├── OrderPage.ts
│   └── WomenPage.ts
├── scripts/
│   ├── generate-allure-metadata.cjs
│   ├── generate-test-summary.cjs
│   ├── prepare-public-allure.cjs
│   └── restore-allure-history.cjs
├── tests/
│   ├── auth.setup.ts
│   ├── addToCart.spec.ts
│   ├── createAccount.spec.ts
│   └── login.spec.ts
├── types/
│   ├── customerinfo.type.ts
│   ├── order.type.ts
│   └── user.type.ts
├── .env.example
├── .gitignore
├── .prettierrc
├── .prettierignore
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22 (developed using 22.18.0)
- npm
- Git
- Java runtime compatible with the installed Allure CLI
- Access to the target e-commerce application and a dedicated test account

### Installation

```bash
git clone https://github.com/malkimaduka/PlaywrightAutomationFramework.git
cd PlaywrightAutomationFramework
npm ci
npx playwright install
```

On Linux, install browser system dependencies if required:

```bash
npx playwright install --with-deps
```

### Environment Configuration

Create a `.env` file in the project root using `.env.example` as a template.

```env
BASE_URL=https://your-test-application.example
EMAIL=your_test_email
PASSWORD=your_test_password
USER_FULL_NAME=Your Test Account Name
```

Use a valid dedicated test account. For CI execution, configure the same four variables as GitHub repository secrets. The `.env` file and saved authentication state must not be committed.

## Running Tests

| Command                          | Description                         |
| -------------------------------- | ----------------------------------- |
| `npm test`                       | Run all configured test projects    |
| `npm run test:smoke`             | Run smoke tests                     |
| `npm run test:regression`        | Run regression tests                |
| `npm run test:chromium`          | Run Chromium projects               |
| `npm run test:firefox`           | Run Firefox projects                |
| `npm run test:webkit`            | Run WebKit projects                 |
| `npm run test:headed`            | Run tests in headed mode            |
| `npm run test:smoke:headed`      | Run smoke tests in headed mode      |
| `npm run test:regression:headed` | Run regression tests in headed mode |
| `npm run test:ui`                | Open Playwright UI mode             |
| `npm run test:debug`             | Run in debug mode                   |

Run a specific test file or combine suite and browser selection:

```bash
npx playwright test tests/login.spec.ts
npm run test:regression -- --project=firefox --project=firefox-authenticated
```

Authentication setup runs automatically when required by dependent projects. Because authenticated checkout tests share an account and modify its cart, use one worker for those tests unless separate accounts are configured.

## Code Quality

```bash
npm run lint -- --max-warnings=0
npm run format:check
npm run typecheck
```

To apply automatic fixes and formatting:

```bash
npm run lint:fix
npm run format
```

## Test Reporting

### Playwright HTML Report

```bash
npm run test:report
```

### Allure Report

Clean old results before a fresh execution to avoid mixing unrelated runs:

```bash
npm run allure:clean
npm run test:regression
npm run allure:generate
npm run allure:open
```

Allure provides execution statistics, browser-level results, custom test steps, durations and available failure diagnostics.

### Public Allure Report

```bash
npm run allure:public:generate
npx allure open allure-public-report
```

The public reporting pipeline prepares a restricted result set, restores previously published history, generates environment and executor metadata, and builds the report for GitHub Pages. Raw failure attachments and arbitrary test parameters are excluded from the public result set.

**[View the latest published Allure dashboard](https://malkimaduka.github.io/PlaywrightAutomationFramework/)**

Historical trends represent successfully published builds rather than every CI execution. The live dashboard may show the previous successful build if a newer execution fails.

## Continuous Integration and Deployment

The GitHub Actions workflow supports:

- Automatic regression execution on pushes and pull requests targeting main or master
- Manual workflow execution with configurable suite (smoke, regression, all) and browser (Chromium, Firefox, WebKit, all)
- Dependency installation and automated lint, formatting and type checks
- Browser installation and test execution
- JUnit test result publishing and dynamic Markdown summaries
- Playwright and Allure report artifact uploads
- Public Allure report deployment on successful pushes to main

```mermaid
flowchart TD
    A[Push / Pull Request / Manual Run] --> B[Install Dependencies]
    B --> C[Lint / Format / Type Check]
    C --> D[Execute Selected Tests]
    D --> E[Generate Summary and Reports]
    E --> F[Workflow Artifacts]
    E --> G{Successful Main Push?}
    G -->|Yes| H[Prepare Public Results and Restore History]
    H --> I[Generate Metadata and Public Report]
    I --> J[Deploy to GitHub Pages]
    G -->|No| K[No Public Deployment]
```

The custom workflow summary displays execution totals, pass rate, browser breakdown, quality gate outcomes and report links.

## Security and Test Data Management

- Credentials are supplied through environment variables and GitHub repository secrets.
- Authentication state and generated report directories are excluded from version control.
- Custom test step descriptions avoid displaying credential values.
- Public Allure results exclude raw diagnostic attachments and unrestricted parameters.
- Failure traces, screenshots, videos and original reports may still contain sensitive information. Review artifact access and contents before uploading or sharing them, particularly in public repositories.
- Use dedicated, non-production test accounts and avoid storing real customer data in test artifacts.

## Design Principles

Maintainability, reusability, separation of concerns, type safety, readable test scenarios and controlled test data management. Shared-account parallel isolation remains an area for improvement.

## Future Enhancements

- AI-assisted test failure analysis and reporting
- Expanded functional and negative test coverage
- Independent test accounts for parallel authenticated execution
- Automated cleanup of generated customer accounts
- Optional scheduled regression execution
- Further reporting security validation and historical build archiving

## Author

**Malki Maduka**  
ISTQB-Certified Software Quality Engineer

Experienced in manual testing, UI and API automation, regression testing and CI/CD integration.

[GitHub Profile](https://github.com/malkimaduka)
