
import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly email: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly emailError: Locator;
    readonly passwordError: Locator;

    constructor(page: Page) {
        this.page = page;

        this.email = page.getByTestId('email');
        this.password = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-submit');
        this.errorMessage = page.getByTestId('login-error');
        this.emailError = page.getByTestId('email-error');
        this.passwordError = page.getByTestId('password-error');
    }

    async goto(): Promise<void> {
        await this.page.goto('/auth/login');
    }

    async enterCredentials(
        email: string,
        password: string
    ): Promise<void> {
        await this.email.fill(email);
        await this.password.fill(password);
    }

    async submitLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterCredentials(email, password);
        await this.submitLogin();
    }
}
