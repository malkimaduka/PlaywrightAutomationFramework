import { expect, Locator, Page } from "@playwright/test";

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

    constructor(page: Page) {
        this.page = page;
        this.orderSummaryHeading = page.getByRole('heading', { name: 'Shopping-cart summary Your' });
        this.itemName = page.locator("//a[text()='Faded Short Sleeves T-shirt']");
        this.itemPrice = page.locator("//li[@class='price']");
        this.itemTotalPrice = page.locator("#total_price");
        this.proceedToCheckoutButton = page.getByRole('link', { name: 'Proceed to checkout' });
        this.addressHeading = page.getByRole('heading', { name: 'Addresses' });
        this.deliveryAddress = page.locator("#address_delivery");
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
    async verifyDeliveryAddressDisplayed(firstName: string, lastName: string, street: string, city: string, country: string, phone: string) {
        await expect(this.deliveryName).toHaveText(`${firstName} ${lastName}`);
        await expect(this.deliveryStreet).toHaveText(street);
        await expect(this.deliveryCity).toHaveText(city);
        await expect(this.deliveryCountry).toHaveText(country);
        await expect(this.deliveryPhone).toHaveText(phone);
    }
    async verifyShippingHeadingDisplayed() {
        await expect(this.shippingHeading).toBeVisible();
    }
    async verifyShippingDetails(carrierName: string,shippingCost: string) {
        await expect(this.myCarrierDeliveryOption).toHaveText(carrierName);
        await expect(this.myCarrierDeliveryPrice).toHaveText(shippingCost);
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

    async verifyProceedToCheckoutFlow(itemName: string, itemPrice: string, itemTotalPrice: string, firstName: string, lastName: string, street: string, city: string, country: string, phone: string, carrierName: string,shippingCost: string) {
        await this.verifyOrderSummaryHeadingDisplayed();
        await this.verifyItemNameDisplayed(itemName);
        await this.verifyItemPriceDisplayed(itemPrice);
        await this.verifyItemTotalPriceDisplayed(itemTotalPrice);
        await this.clickProceedToCheckoutButton();
        await this.verifyAddressHeadingDisplayed();
        await this.verifyDeliveryAddressDisplayed(firstName, lastName, street, city, country, phone);
        await this.clickProcessAddressButton();
        await this.verifyShippingHeadingDisplayed();
        await this.verifyShippingDetails(carrierName,shippingCost);
        await this.clickAgreeToTermsCheckbox();
        await this.clickProcessCarrierButton();
        await this.verifyPaymentHeadingDisplayed();
        await this.verifyPaymentOptionDisplayed();
    }
}