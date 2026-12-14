import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { WomenPage } from '../pages/WomenPage';
import { OrderPage } from '../pages/OrderPage';
import { getAddressInfo, getItemInfo, getShippingInfo } from '../data/order.data';
import { LoginPage } from '../pages/LoginPage';
import { getUserdata } from '../data/user.data';


test('Verify add item to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const womenPage = new WomenPage(page);
    const orderPage = new OrderPage(page);

    const user = getUserdata();
    const item = getItemInfo();
    const address = getAddressInfo();
    const shipping = getShippingInfo();

    await homePage.signIn("Automation Practice");
    await loginPage.login(getUserdata().emailAddress, getUserdata().password); 
    await homePage.verifyUserNameDisplayed(user.fullName); 
    await homePage.clickWomenLink();
    await womenPage.addItemToCart(item);   
    await orderPage.verifyProceedToCheckoutFlow(item,address,shipping);

});
