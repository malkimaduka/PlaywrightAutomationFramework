import { test } from '../fixtures/test.fixture';
import { getAddressInfo, getItemInfo, getShippingInfo } from '../data/order.data';
import { getUserdata } from '../data/user.data';

test('Verify add item to cart', async ({ homePage, loginPage, womenPage, orderPage }) => {
    const user = getUserdata();
    const item = getItemInfo();
    const address = getAddressInfo();
    const shipping = getShippingInfo();

    await homePage.signIn("Automation Practice");
    await loginPage.login(user.emailAddress, user.password); 
    await homePage.verifyUserNameDisplayed(user.fullName); 
    await homePage.clickWomenLink();
    await womenPage.addItemToCart(item);   
    await orderPage.verifyProceedToCheckoutFlow(item,address,shipping);

});
