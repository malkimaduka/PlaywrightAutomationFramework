import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env.config';

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        [
            'junit',
            {
                outputFile: 'test-results/results.xml',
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
            use: { ...devices['Desktop Chrome'] },
        },

        // Unauthenticated tests
        {
            name: 'chromium',
            testMatch: [/login\.spec\.ts/, /createAccount\.spec\.ts/],
            use: {
                ...devices['Desktop Chrome'],
            },
        },

        // Authenticated tests
        {
            name: 'chromium-authenticated',
            testMatch: /addToCart\.spec\.ts/,
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/user.json',
            },
        },
    ],
});
