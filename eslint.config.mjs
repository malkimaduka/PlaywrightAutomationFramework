import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
    {
        ignores: [
            'node_modules/**',
            'playwright-report/**',
            'test-results/**',
            'playwright/.auth/**',
            'playwright/.cache/**',
            'dist/**',
            'allure-results/**',
            'allure-report/**',
            'allure-public-results/**',
            'allure-public-report/**',
        ],
    },

    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: ['**/*.ts'],
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
        rules: {
            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/no-explicit-any': 'warn',
            'no-console': 'warn',
        },
    },

    {
        ...playwright.configs['flat/recommended'],
        files: ['tests/**/*.ts', 'pages/**/*.ts'],
        rules: {
            ...playwright.configs['flat/recommended'].rules,

            'playwright/no-focused-test': 'error',

            'playwright/no-wait-for-timeout': 'error',

            'playwright/expect-expect': [
                'warn',
                {
                    assertFunctionNames: [
                        'expect',
                        'verifyUserNameDisplayed',
                        'verifyAccountCreationMessage',
                        'verifyProceedToCheckoutFlow',
                        'verifyLoginErrorMessage',
                    ],
                },
            ],
        },
    },

    prettier,
);
