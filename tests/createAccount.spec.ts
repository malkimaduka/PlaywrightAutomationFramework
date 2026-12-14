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
  
  const customerInfo = getCustomerInfo();

  await homePage.signIn("Automation Practice");
  await loginPage.createAccount(customerInfo.emailAddress);
  await createAnAccountPage.createAccount(customerInfo);
  await myAccountPage.verifyAccountCreationMessage();
});