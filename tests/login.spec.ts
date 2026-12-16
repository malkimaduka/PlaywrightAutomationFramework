import { test } from '../fixtures/test.fixture';
import { getUserdata } from '../data/user.data';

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
