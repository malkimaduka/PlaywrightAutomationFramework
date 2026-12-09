import { Locator, Page } from "@playwright/test";

export class CreateAnAccountPage {
    readonly page: Page;
    readonly titleRadioButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly passwordInput: Locator;
    readonly dateDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;
    readonly specialOffersCheckbox: Locator;
    readonly newsletterCheckbox: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.titleRadioButton = page.getByRole('radio', { name: 'Mrs.' });
        this.firstNameInput = page.getByRole('textbox', { name: 'First name *' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last name *' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password *' });
        this.dateDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');
        this.specialOffersCheckbox = page.getByRole('checkbox', { name: 'Receive special offers from' });
        this.newsletterCheckbox = page.getByRole('checkbox', { name: 'Sign up for our newsletter!' });
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }
    async selectTitle() {
        await this.titleRadioButton.check();
    }
    async enterFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }
    async enterLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }
    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }
    async selectDate(date: string) {
        await this.dateDropdown.selectOption(date);
    }
    async selectMonth(month: string) {
        await this.monthDropdown.selectOption(month);
    }
    async selectYear(year: string) {
        await this.yearDropdown.selectOption(year);
    }
    async checkSpecialOffers() {
        await this.specialOffersCheckbox.check();
    }
    async checkNewsletter() {
        await this.newsletterCheckbox.check();
    }
    async clickRegisterButton() {
        await this.registerButton.click();
    }   
    async createAccount(customerInfo: { firstName: string; lastName: string; password: string; date: string; month: string; year: string; }) {
        await this.selectTitle();
        await this.enterFirstName(customerInfo.firstName);
        await this.enterLastName(customerInfo.lastName);
        await this.enterPassword(customerInfo.password);
        await this.selectDate(customerInfo.date);
        await this.selectMonth(customerInfo.month);
        await this.selectYear(customerInfo.year);
        await this.checkSpecialOffers();
        await this.checkNewsletter();
        await this.clickRegisterButton();
    }

}
