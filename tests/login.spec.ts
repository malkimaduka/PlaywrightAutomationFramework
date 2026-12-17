import { test } from '../fixtures/test.fixture';
import {
    getUserdata,
    getUserWithInvalidPassword,
    getUserWithEmptyEmail,
    getUserWithEmptyPassword,
    getUserWithUnregisteredEmail,
} from '../data/user.data';

test(
    'Verify successful user login',
    {
        tag: ['@smoke', '@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserdata();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Login with valid credentials', async () => {
            await loginPage.login(userData.emailAddress, userData.password);
        });

        await test.step('Verify successful login', async () => {
            await homePage.verifyUserNameDisplayed(userData.fullName);
        });
    },
);

test(
    'Verify login with invalid password',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithInvalidPassword();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Login with invalid password', async () => {
            await loginPage.login(userData.emailAddress, userData.password);
        });

        await test.step('Verify authentication error message', async () => {
            await loginPage.verifyLoginErrorMessage('Authentication failed.');
        });
    },
);

test(
    'Verify login with empty password',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithEmptyPassword();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Login without entering password', async () => {
            await loginPage.login(userData.emailAddress, userData.password);
        });

        await test.step('Verify password validation message', async () => {
            await loginPage.verifyLoginErrorMessage('Password is required.');
        });
    },
);

test(
    'Verify login with empty email',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithEmptyEmail();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Login without entering email', async () => {
            await loginPage.login(userData.emailAddress, userData.password);
        });

        await test.step('Verify email validation message', async () => {
            await loginPage.verifyLoginErrorMessage('An email address required.');
        });
    },
);

test(
    'Verify login with unregistered email',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithUnregisteredEmail();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Login with unregistered email', async () => {
            await loginPage.login(userData.emailAddress, userData.password);
        });

        await test.step('Verify authentication error message', async () => {
            await loginPage.verifyLoginErrorMessage('Authentication failed.');
        });
    },
);
