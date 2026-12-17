import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env.config';

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        [
            'junit',
            {
                outputFile: 'test-results/results.xml',
            },
        ],
        [
            'allure-playwright',
            {
                resultsDir: 'allure-results',
                detail: false,
            },
        ],
    ],

    use: {
        baseURL: ENV.BASE_URL,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure',
    },

    projects: [
        // Authentication setup
        {
            name: 'setup',
            testMatch: /auth\.setup\.ts/,
            use: {
                ...devices['Desktop Chrome'],
            },
        },

        // Chromium - Unauthenticated tests
        {
            name: 'chromium',
            testMatch: [/login\.spec\.ts/, /createAccount\.spec\.ts/],
            use: {
                ...devices['Desktop Chrome'],
            },
        },

        // Chromium - Authenticated tests
        {
            name: 'chromium-authenticated',
            testMatch: /addToCart\.spec\.ts/,
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/user.json',
            },
        },

        // Firefox - Unauthenticated tests
        {
            name: 'firefox',
            testMatch: [/login\.spec\.ts/, /createAccount\.spec\.ts/],
            use: {
                ...devices['Desktop Firefox'],
            },
        },

        // Firefox - Authenticated tests
        {
            name: 'firefox-authenticated',
            testMatch: /addToCart\.spec\.ts/,
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Firefox'],
                storageState: 'playwright/.auth/user.json',
            },
        },

        // WebKit - Unauthenticated tests
        {
            name: 'webkit',
            testMatch: [/login\.spec\.ts/, /createAccount\.spec\.ts/],
            use: {
                ...devices['Desktop Safari'],
            },
        },

        // WebKit - Authenticated tests
        {
            name: 'webkit-authenticated',
            testMatch: /addToCart\.spec\.ts/,
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Safari'],
                storageState: 'playwright/.auth/user.json',
            },
        },
    ],
});
