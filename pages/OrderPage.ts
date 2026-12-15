import { expect, Locator, Page } from '@playwright/test';
import { ItemInfo, AddressInfo, ShippingInfo } from '../types/order.type';

export class OrderPage {
    readonly page: Page;
    readonly orderSummaryHeading: Locator;
    readonly itemName: Locator;
    readonly itemPrice: Locator;
    readonly itemTotalPrice: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly addressHeading: Locator;
    readonly deliveryAddress: Locator;
    readonly deliveryName: Locator;
    readonly deliveryStreet: Locator;
    readonly deliveryCity: Locator;
    readonly deliveryCountry: Locator;
    readonly deliveryPhone: Locator;
    readonly shippingHeading: Locator;
    readonly myCarrierDeliveryOption: Locator;
    readonly myCarrierDeliveryPrice: Locator;
    readonly agreeToTermsCheckbox: Locator;
    readonly paymentHeading: Locator;
    readonly paymentOption: Locator;
    readonly processAddress: Locator;
    readonly processCarrier: Locator;
    readonly deleteCartItemButton: Locator;
    readonly emptyCartMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderSummaryHeading = page.getByRole('heading', {
            name: 'Shopping-cart summary Your',
        });
        this.itemName = page.locator("//a[text()='Faded Short Sleeves T-shirt']");
        this.itemPrice = page.locator("//li[@class='price']");
        this.itemTotalPrice = page.locator('#total_price');
        this.proceedToCheckoutButton = page.getByRole('link', { name: 'Proceed to checkout' });
        this.addressHeading = page.getByRole('heading', { name: 'Addresses' });
        this.deliveryAddress = page.locator('#address_delivery');
        this.deliveryName = this.deliveryAddress.locator('.address_firstname');
        this.deliveryStreet = this.deliveryAddress.locator('.address_address1');
        this.deliveryCity = this.deliveryAddress.locator('.address_city');
        this.deliveryCountry = this.deliveryAddress.locator('.address_country_name');
        this.deliveryPhone = this.deliveryAddress.locator('.address_phone');
        this.shippingHeading = page.getByRole('heading', { name: 'Shipping:' });
        this.myCarrierDeliveryOption = page.locator('.delivery_option td strong');
        this.myCarrierDeliveryPrice = page.locator('div.delivery_option_price');
        this.agreeToTermsCheckbox = page.getByRole('checkbox', { name: 'I agree to the terms of' });
        this.paymentHeading = page.getByRole('heading', { name: 'Please choose your payment' });
        this.paymentOption = page.getByText('No payment modules have been');
        this.processAddress = page.locator('[name="processAddress"]');
        this.processCarrier = page.locator('[name="processCarrier"]');
        this.deleteCartItemButton = page.locator('a.cart_quantity_delete');
        this.emptyCartMessage = page.getByText('Your shopping cart is empty.', { exact: true });
        this.deleteCartItemButton = page.locator('a.cart_quantity_delete:visible');
        this.emptyCartMessage = page
            .getByText('Your shopping cart is empty.', { exact: true })
            .filter({ visible: true });
    }

    async verifyOrderSummaryHeadingDisplayed() {
        await expect(this.orderSummaryHeading).toBeVisible();
    }

    async verifyItemNameDisplayed(itemName: string) {
        await expect(this.itemName).toHaveText(itemName);
    }
    async verifyItemPriceDisplayed(itemPrice: string) {
        await expect(this.itemPrice).toHaveText(itemPrice);
    }
    async verifyItemTotalPriceDisplayed(itemTotalPrice: string) {
        await expect(this.itemTotalPrice).toHaveText(itemTotalPrice);
    }
    async clickProceedToCheckoutButton() {
        await this.proceedToCheckoutButton.click();
    }
    async verifyAddressHeadingDisplayed() {
        await expect(this.addressHeading).toBeVisible();
    }
    async verifyDeliveryAddressDisplayed(address: AddressInfo) {
        await expect(this.deliveryName).toHaveText(`${address.firstName} ${address.lastName}`);
        await expect(this.deliveryStreet).toHaveText(address.street);
        await expect(this.deliveryCity).toHaveText(address.city);
        await expect(this.deliveryCountry).toHaveText(address.country);
        await expect(this.deliveryPhone).toHaveText(address.phone);
    }
    async verifyShippingHeadingDisplayed() {
        await expect(this.shippingHeading).toBeVisible();
    }
    async verifyShippingDetails(shipping: ShippingInfo) {
        await expect(this.myCarrierDeliveryOption).toHaveText(shipping.carrierName);
        await expect(this.myCarrierDeliveryPrice).toHaveText(shipping.shippingCost);
    }
    async clickAgreeToTermsCheckbox() {
        await this.agreeToTermsCheckbox.check();
    }
    async verifyPaymentHeadingDisplayed() {
        await expect(this.paymentHeading).toBeVisible();
    }
    async verifyPaymentOptionDisplayed() {
        await expect(this.paymentOption).toBeVisible();
    }
    async clickProcessAddressButton() {
        await this.processAddress.click();
    }
    async clickProcessCarrierButton() {
        await this.processCarrier.click();
    }

    async verifyProceedToCheckoutFlow(
        item: ItemInfo,
        address: AddressInfo,
        shipping: ShippingInfo,
    ) {
        await this.verifyOrderSummaryHeadingDisplayed();
        await this.verifyItemNameDisplayed(item.name);
        await this.verifyItemPriceDisplayed(item.price);
        await this.verifyItemTotalPriceDisplayed(item.totalPrice);

        await this.clickProceedToCheckoutButton();

        await this.verifyAddressHeadingDisplayed();
        await this.verifyDeliveryAddressDisplayed(address);
        await this.clickProcessAddressButton();

        await this.verifyShippingHeadingDisplayed();
        await this.verifyShippingDetails(shipping);
        await this.clickAgreeToTermsCheckbox();
        await this.clickProcessCarrierButton();

        await this.verifyPaymentHeadingDisplayed();
        await this.verifyPaymentOptionDisplayed();
    }
    async navigateToCartPage() {
        await this.page.goto('/order');
    }
    async verifyCartIsEmpty() {
        await expect(this.emptyCartMessage).toBeVisible();
    }
    async clearShoppingCart() {
        await this.navigateToCartPage();
        await expect(
            this.deleteCartItemButton.first().or(this.emptyCartMessage).first(),
        ).toBeVisible();

        while ((await this.deleteCartItemButton.count()) > 0) {
            const currentItemCount = await this.deleteCartItemButton.count();
            await this.deleteCartItemButton.first().click();
            await expect(this.deleteCartItemButton).toHaveCount(currentItemCount - 1);
        }
        await this.verifyCartIsEmpty();
    }
}
