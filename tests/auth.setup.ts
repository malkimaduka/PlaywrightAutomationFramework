import { test as setup } from '../fixtures/test.fixture';
import { getUserdata } from '../data/user.data';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page, homePage, loginPage }) => {
    const user = getUserdata();
    await homePage.signIn('Automation Practice');
    await loginPage.login(user.emailAddress, user.password);

    await homePage.verifyUserNameDisplayed(user.fullName);

    await page.context().storageState({ path: authFile });
});
