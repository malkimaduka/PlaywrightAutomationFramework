import { Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly createAccountEmail: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('#email');
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
        this.createAccountEmail = page.locator('#email_create');
        this.createAccountButton = page.locator('#SubmitCreate');
    }
    async enterEmail(email: string) {
        await this.emailInput.fill(email);
    }
    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }
    async clickSignInButton() {
        await this.signInButton.click();
    }
    async login(email: string, password: string) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickSignInButton();
    }
    async enterCreateAccountEmail(email: string) {
        await this.createAccountEmail.fill(email);
    }
    async clickCreateAccountButton() {
        await this.createAccountButton.click();
    }
    async createAccount(email: string) {
        await this.enterCreateAccountEmail(email);
        await this.clickCreateAccountButton();
    }
}
