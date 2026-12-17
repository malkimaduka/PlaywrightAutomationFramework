import { test as setup } from '../fixtures/test.fixture';
import { getUserdata } from '../data/user.data';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page, homePage, loginPage }) => {
    const user = getUserdata();

    await setup.step('Navigate to login page', async () => {
        await homePage.signIn('Automation Practice');
    });

    await setup.step('Login with valid credentials', async () => {
        await loginPage.login(user.emailAddress, user.password);
    });

    await setup.step('Verify successful authentication', async () => {
        await homePage.verifyUserNameDisplayed(user.fullName);
    });

    await setup.step('Save authentication state', async () => {
        await page.context().storageState({ path: authFile });
    });
});
