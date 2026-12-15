import { test as base } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { CreateAnAccountPage } from '../pages/CreateAnAccountPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { WomenPage } from '../pages/WomenPage';
import { OrderPage } from '../pages/OrderPage';

type PageFixtures = {
    homePage: HomePage;
    loginPage: LoginPage;
    createAnAccountPage: CreateAnAccountPage;
    myAccountPage: MyAccountPage;
    womenPage: WomenPage;
    orderPage: OrderPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    createAnAccountPage: async ({ page }, use) => {
        await use(new CreateAnAccountPage(page));
    },

    myAccountPage: async ({ page }, use) => {
        await use(new MyAccountPage(page));
    },

    womenPage: async ({ page }, use) => {
        await use(new WomenPage(page));
    },

    orderPage: async ({ page }, use) => {
        await use(new OrderPage(page));
    },
});

export { expect } from '@playwright/test';
