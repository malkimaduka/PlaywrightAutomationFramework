import { test } from '../fixtures/test.fixture';
import { getAddressInfo, getItemInfo, getShippingInfo } from '../data/order.data';
import { getUserdata } from '../data/user.data';

test.beforeEach(async ({ homePage, orderPage }) => {
    const user = getUserdata();

    await test.step('Navigate to home page', async () => {
        await homePage.navigateToHomePage();
    });

    await test.step('Verify authenticated user', async () => {
        await homePage.verifyUserNameDisplayed(user.fullName);
    });

    await test.step('Clear existing shopping cart', async () => {
        await orderPage.clearShoppingCart();
    });
});

test.afterEach(async ({ orderPage }) => {
    await test.step('Clean up shopping cart', async () => {
        await orderPage.clearShoppingCart();
    });
});

test(
    'Verify add item to cart',
    {
        tag: ['@regression', '@smoke'],
    },
    async ({ homePage, womenPage, orderPage }) => {
        const item = getItemInfo();
        const address = getAddressInfo();
        const shipping = getShippingInfo();

        await test.step('Navigate to women product category', async () => {
            await homePage.clickWomenLink();
        });

        await test.step('Add selected product to shopping cart', async () => {
            await womenPage.addItemToCart(item);
        });

        await test.step('Verify checkout flow', async () => {
            await orderPage.verifyProceedToCheckoutFlow(item, address, shipping);
        });
    },
);
