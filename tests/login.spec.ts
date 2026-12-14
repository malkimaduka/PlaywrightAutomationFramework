import test from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { getUserdata } from "../data/user.data";

test('Verify successful user login', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  const userData = getUserdata();

  await homePage.signIn("Automation Practice")
  await loginPage.login(userData.emailAddress, userData.password); 
  await homePage.verifyUserNameDisplayed(userData.fullName); 

});