import { expect, Locator, Page } from "@playwright/test";

export class WomenPage {
    readonly page: Page;
    readonly tshirtNameLink: Locator;
    readonly tshirtName: Locator;
    readonly tshirtPrice: Locator;
    readonly addToCartButton: Locator;
    readonly productAddedToCartMessage: Locator;
    readonly proceedToCheckoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.tshirtNameLink = page.getByText('Faded Short Sleeves T-shirt', { exact: true });
        this.tshirtName = page.getByRole('heading', { name: 'Faded Short Sleeves T-shirt' });
        this.tshirtPrice = page.getByText('$16.51');
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.productAddedToCartMessage = page.getByText('Product successfully added to');
        this.proceedToCheckoutButton = page.getByRole('link', { name: 'Proceed to checkout' });

    }
    async clicktshirtName() {
        await this.tshirtNameLink.click();
    }
    async verifytshirtNameDisplayed() {
        await expect(this.tshirtName).toBeVisible();
    }
    async verifytshirtPriceDisplayed() {
        await expect(this.tshirtPrice).toBeVisible();
    }
    async clickAddToCartButton() {
        await this.addToCartButton.click();
    }
    async verifyProductAddedToCartMessageDisplayed() {
        await expect(this.productAddedToCartMessage).toBeVisible();
    }
    async clickProceedToCheckoutButton() {
        await this.proceedToCheckoutButton.click();
    }
    async addItemToCart() {
        await this.clicktshirtName();
        await this.verifytshirtNameDisplayed();
        await this.verifytshirtPriceDisplayed();
        await this.clickAddToCartButton();
        await this.verifyProductAddedToCartMessageDisplayed();
        await this.clickProceedToCheckoutButton();
    }
}