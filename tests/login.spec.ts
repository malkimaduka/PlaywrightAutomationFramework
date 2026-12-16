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

        await homePage.signIn('Automation Practice');
        await loginPage.login(userData.emailAddress, userData.password);
        await homePage.verifyUserNameDisplayed(userData.fullName);
    },
);

test(
    'Verify login with invalid password',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithInvalidPassword();

        await homePage.signIn('Automation Practice');

        await loginPage.login(userData.emailAddress, userData.password);

        await loginPage.verifyLoginErrorMessage('Authentication failed.');
    },
);

test(
    'Verify login with empty password',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithEmptyPassword();

        await homePage.signIn('Automation Practice');

        await loginPage.login(userData.emailAddress, userData.password);

        await loginPage.verifyLoginErrorMessage('Password is required.');
    },
);

test(
    'Verify login with empty email',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithEmptyEmail();

        await homePage.signIn('Automation Practice');

        await loginPage.login(userData.emailAddress, userData.password);

        await loginPage.verifyLoginErrorMessage('An email address required.');
    },
);

test(
    'Verify login with unregistered email',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage }) => {
        const userData = getUserWithUnregisteredEmail();

        await homePage.signIn('Automation Practice');

        await loginPage.login(userData.emailAddress, userData.password);

        await loginPage.verifyLoginErrorMessage('Authentication failed.');
    },
);
