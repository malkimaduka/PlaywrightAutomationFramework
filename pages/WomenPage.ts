import { expect, Locator, Page } from "@playwright/test";
import { ItemInfo } from "../types/order.type";

export class WomenPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly productAddedToCartMessage: Locator;
    readonly proceedToCheckoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.productAddedToCartMessage = page.getByText('Product successfully added to');
        this.proceedToCheckoutButton = page.getByRole('link', { name: 'Proceed to checkout' });
    }
    private getProductNameLink(productName: string): Locator {
        return this.page.getByText(productName, {
            exact: true
        });
    }

    private getProductName(productName: string): Locator {
        return this.page.getByRole('heading', {
            name: productName,
            exact: true
        });
    }

    private getProductPrice(price: string): Locator {
        return this.page.getByText(price, {
            exact: true
        });
    }
    async clickProductName(productName: string) {
        await this.getProductNameLink(productName).click();
    }

    async verifyProductNameDisplayed(productName: string) {
        await expect(
            this.getProductName(productName)
        ).toBeVisible();
    }

    async verifyProductPriceDisplayed(price: string) {
        await expect(
            this.getProductPrice(price)
        ).toBeVisible();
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

    async addItemToCart(item: ItemInfo) {
        await this.clickProductName(item.name);
        await this.verifyProductNameDisplayed(item.name);
        await this.verifyProductPriceDisplayed(item.price);
        await this.clickAddToCartButton();
        await this.verifyProductAddedToCartMessageDisplayed();
        await this.clickProceedToCheckoutButton();
    }
}