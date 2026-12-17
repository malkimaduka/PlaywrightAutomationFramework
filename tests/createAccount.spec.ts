import { test } from '../fixtures/test.fixture';
import { getCustomerInfo } from '../data/customerinfo.data';

test(
    'Verify successful account creation',
    {
        tag: ['@regression'],
    },
    async ({ homePage, loginPage, createAnAccountPage, myAccountPage }) => {
        const customerInfo = getCustomerInfo();

        await test.step('Navigate to login page', async () => {
            await homePage.signIn('Automation Practice');
        });

        await test.step('Initiate customer registration', async () => {
            await loginPage.createAccount(customerInfo.emailAddress);
        });

        await test.step('Complete customer registration', async () => {
            await createAnAccountPage.createAccount(customerInfo);
        });

        await test.step('Verify successful account creation', async () => {
            await myAccountPage.verifyAccountCreationMessage();
        });
    },
);
