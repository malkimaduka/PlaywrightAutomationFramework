import { test } from '../fixtures/test.fixture';
import { getCustomerInfo } from '../data/customerinfo.data';

test(
    'Verify successful account creation',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage, createAnAccountPage, myAccountPage }) => {
        const customerInfo = getCustomerInfo();

        await homePage.signIn('Automation Practice');
        await loginPage.createAccount(customerInfo.emailAddress);
        await createAnAccountPage.createAccount(customerInfo);
        await myAccountPage.verifyAccountCreationMessage();
    },
);
