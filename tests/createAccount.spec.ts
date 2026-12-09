import { test, expect } from '@playwright/test';
import { getCustomerInfo } from '../data/customerinfo.data';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CreateAnAccountPage } from '../pages/CreateAnAccountPage';
import { MyAccountPage } from '../pages/MyAccountPage';


test('Verify successful account creation', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const createAnAccountPage = new CreateAnAccountPage(page);
  const myAccountPage = new MyAccountPage(page);

  await homePage.signIn("Automation Practice");
  await loginPage.createAccount(getCustomerInfo().emailAddress);
  await createAnAccountPage.createAccount({
    firstName: getCustomerInfo().firstName,
    lastName: getCustomerInfo().lastName,
    password: getCustomerInfo().password,
    date: getCustomerInfo().date,
    month: getCustomerInfo().month,
    year: getCustomerInfo().year
  });
  await myAccountPage.verifyAccountCreationMessage();
  await page.close();
});