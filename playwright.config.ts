import { defineConfig, devices } from '@playwright/test';

const uiSettings = {
    baseURL: process.env.TOOLSHOP_ISOLATED === '1'
        ? 'http://localhost:4200'
        : 'https://practicesoftwaretesting.com',

    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
} as const;

export default defineConfig({
    testDir: './tests',

    // Sequential execution for shared test environment
    fullyParallel: false,
    workers: 1,

    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,

    timeout: 30_000,

    expect: {
        timeout: 5_000,
    },

    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never',
        }],
    ],

    projects: [
        // API testing
        {
            name: 'api',
            testDir: './api-tests',
            use: {
                baseURL: 'https://api.practicesoftwaretesting.com',
            },
        },

        // Chromium - Full regression suite
        {
            name: 'ui',
            testDir: './tests',
            use: {
                ...devices['Desktop Chrome'],
                ...uiSettings,
            },
        },

        // Firefox - Smoke tests
        {
            name: 'firefox',
            testDir: './tests',
            grep: /@smoke\b/,
            use: {
                ...devices['Desktop Firefox'],
                ...uiSettings,
            },
        },

        // WebKit - Smoke tests
        {
            name: 'webkit',
            testDir: './tests',
            grep: /@smoke\b/,
            use: {
                ...devices['Desktop Safari'],
                ...uiSettings,
            },
        },
    ],
});