import { test } from '../fixtures/test.fixture';
import { getAddressInfo, getItemInfo, getShippingInfo } from '../data/order.data';
import { getUserdata } from '../data/user.data';


test.beforeEach(async ({ homePage, loginPage, orderPage }) => {

    const user = getUserdata();

    await homePage.signIn("Automation Practice");
    await loginPage.login(user.emailAddress,user.password);
    await homePage.verifyUserNameDisplayed(user.fullName);
    await orderPage.clearShoppingCart();
});


test.afterEach(async ({ orderPage }) => {
    await orderPage.clearShoppingCart();
});


test('Verify add item to cart', async ({homePage,womenPage,orderPage}) => {

    const item = getItemInfo();
    const address = getAddressInfo();
    const shipping = getShippingInfo();

    await homePage.clickWomenLink();
    await womenPage.addItemToCart(item);
    await orderPage.verifyProceedToCheckoutFlow(item,address,shipping);
});