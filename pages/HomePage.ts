import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly signInLink: Locator;
    readonly womenLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signInLink = page.getByRole('link', { name: 'Sign in' });
        this.womenLink = page.getByRole('link', {
            name: 'Women',
            description: 'Women',
            exact: true,
        });
    }
    private getUserNameLocator(fullName: string): Locator {
        return this.page.getByRole('link', {
            name: fullName,
            exact: true,
        });
    }
    async navigateToHomePage() {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded',
        });
    }
    async verifyPageTitle(exppectedTitle: string) {
        await expect(this.page).toHaveTitle(exppectedTitle);
    }
    async clickSignInLink() {
        await this.signInLink.click();
    }
    async verifyUserNameDisplayed(fullName: string) {
        await expect(this.getUserNameLocator(fullName)).toBeVisible();
    }
    async signIn(exppectedTitle: string) {
        await this.navigateToHomePage();
        await this.verifyPageTitle(exppectedTitle);
        await this.clickSignInLink();
    }
    async clickWomenLink() {
        await this.womenLink.click();
    }
}
