import { expect, Locator, Page } from "@playwright/test";

export class MyAccountPage {
    readonly page: Page;
    readonly accountCreationMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.accountCreationMessage = page.getByText('Your account has been created.');
    }
    async verifyAccountCreationMessage() {
        await expect(this.accountCreationMessage).toBeVisible();
    }

}