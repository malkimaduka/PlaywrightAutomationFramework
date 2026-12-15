import { Locator, Page } from '@playwright/test';
import { CustomerInfo } from '../types/customerinfo.type';

export class CreateAnAccountPage {
    readonly page: Page;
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
        this.firstNameInput = page.getByRole('textbox', { name: 'First name *' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last name *' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password *' });
        this.dateDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');
        this.specialOffersCheckbox = page.getByRole('checkbox', {
            name: 'Receive special offers from',
        });
        this.newsletterCheckbox = page.getByRole('checkbox', {
            name: 'Sign up for our newsletter!',
        });
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }
    async selectTitle(title: CustomerInfo['title']) {
        await this.page
            .getByRole('radio', {
                name: title,
                exact: true,
            })
            .check();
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
    async createAccount(customerInfo: CustomerInfo) {
        await this.selectTitle(customerInfo.title);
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
