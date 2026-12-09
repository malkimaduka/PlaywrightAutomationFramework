import test from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { getUserdata } from "../data/user.data";

test('Verify successful user login', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.signIn("Automation Practice")
  await loginPage.login(getUserdata().emailAddress, getUserdata().password); 
  await homePage.verifyUserNameDisplayed(); 
  await page.close();

});