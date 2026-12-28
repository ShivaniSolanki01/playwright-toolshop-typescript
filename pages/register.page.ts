import { Page, Locator, expect } from '@playwright/test';
import type { Customer } from '../test-data/registration-data';

export class RegisterPage {
    readonly page: Page;

    // Personal details
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly dob: Locator;

    // Address details
    readonly country: Locator;
    readonly postcode: Locator;
    readonly houseNumber: Locator;
    readonly street: Locator;
    readonly city: Locator;
    readonly state: Locator;

    // Account details
    readonly phone: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly registerButton: Locator;
    readonly duplicateEmailError: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstName = page.getByTestId(/^first[-_]name$/);
        this.lastName = page.getByTestId(/^last[-_]name$/);
        this.dob = page.getByTestId('dob');

        this.country = page.getByTestId('country');
        this.postcode = page.getByTestId(/^postal[-_]code$/);
        this.houseNumber = page.getByRole('textbox', {
            name: 'House number',
        });

        this.street = page.getByTestId('street');
        this.city = page.getByTestId('city');
        this.state = page.getByTestId('state');

        this.phone = page.getByTestId('phone');
        this.email = page.getByTestId('email');
        this.password = page.getByTestId('password');

        this.registerButton = page.getByRole('button', {
            name: /^register$/i,
        });

        this.duplicateEmailError = page.getByText(
            /e-?mail.{0,60}(?:already (?:been )?(?:taken|registered|exists|in use|used)|is in use)|duplicate e-?mail/i
        );
    }

    // Open registration page
    async goto(): Promise<void> {
        await this.page.goto('/auth/register', {
            waitUntil: 'domcontentloaded',
        });
    }

    // Complete registration form
    async register(customer: Customer): Promise<void> {
        // Personal details
        await this.firstName.fill(customer.firstName);
        await this.lastName.fill(customer.lastName);
        await this.dob.fill(customer.dob);

        // Address details
        await this.country.selectOption({ label: customer.country });
        await this.postcode.fill(customer.postcode);
        await this.houseNumber.fill(customer.houseNumber);
        await this.houseNumber.blur();

        // Verify automatic address lookup
        await expect(this.street).toHaveValue(/\S/);
        await expect(this.city).toHaveValue(/\S/);
        await expect(this.state).toHaveValue(/\S/);

        // Verify house number is retained
        await expect(this.houseNumber).toHaveValue(customer.houseNumber);

        // Contact details
        await this.phone.fill(customer.phone);
        await this.email.fill(customer.email);
        await this.password.fill(customer.password);
        await this.password.blur();

        // Submit registration
        await this.registerButton.click();
    }

    // Verify successful registration
    async expectLogin(): Promise<void> {
        await expect(this.page).toHaveURL(
            /\/auth\/login\/?(?:[?#].*)?$/
        );

        const loginButton = this.page.getByTestId('login-submit');

        await expect(loginButton).toBeAttached({
            timeout: 10000,
        });

        await expect(loginButton).toBeVisible();
    }

    // Verify duplicate email validation
    async expectDuplicateEmail(): Promise<void> {
        await expect(this.duplicateEmailError).toBeVisible();

        await expect(this.page).toHaveURL(
            /\/auth\/register\/?(?:[?#].*)?$/
        );
    }
}