import { expect, type Page, type Locator } from '@playwright/test';
import type { checkoutData } from '../test-data/checkout-data';

export class CheckoutPage {
    readonly postcode: Locator;
    readonly continueButton: Locator;

    constructor(private readonly page: Page) {
        this.postcode = page.getByLabel('Postal Code');
        this.continueButton = page.getByTestId('proceed-3');
    }

    // Sign in during checkout
    async signIn(email: string, password: string): Promise<void> {
        const page = this.page;

        const proceed = page.getByRole('button', {
            name: /proceed to checkout/i,
        });

        await proceed.click();

        await page.getByRole('textbox', {
            name: /email address/i,
        }).fill(email);

        await page.getByRole('textbox', {
            name: /password/i,
        }).fill(password);

        await page.getByRole('button', {
            name: 'Login',
            exact: true,
        }).click();

        await expect(
            page.getByText(/you are already logged in/i)
        ).toBeVisible();

        await proceed.click();
    }

    // Complete and verify billing details
    async completeBilling(data: typeof checkoutData): Promise<void> {
        const { savedAddress, billingDetails: billing } = data;

        const country = this.page.getByLabel('Country');
        const house = this.page.getByLabel('House number');
        const street = this.page.getByLabel('Street');
        const city = this.page.getByLabel('City');
        const state = this.page.getByLabel('State');

        const lookup = this.page.getByText(
            /looking up your address/i
        );

        // Wait for saved customer address
        await expect(country).toBeVisible();
        await expect(street).toHaveValue(savedAddress.street);
        await expect(city).toHaveValue(savedAddress.city);
        await expect(lookup).toBeHidden();

        // Enter Australian billing details
        await country.selectOption({ label: billing.country });
        await this.postcode.fill(billing.postcode);

        // Wait for automatic address lookup
        await Promise.all([
            expect(lookup).toBeVisible(),
            house.fill(billing.houseNumber).then(() => house.blur()),
        ]);

        await expect(lookup).toBeHidden();

        // Verify original billing inputs
        await expect(country).toHaveValue(billing.countryCode);
        await expect(this.postcode).toHaveValue(billing.postcode);
        await expect(house).toHaveValue(billing.houseNumber);

        // Verify automatically populated address
        await expect(street).toHaveValue(/\S/);
        await expect(city).toHaveValue(/\S/);
        await expect(state).toHaveValue(/\S/);

        // Verify billing form is valid
        await expect(this.continueButton).toBeEnabled();
    }

    // Clear postal code for negative testing
    async clearPostcode(): Promise<void> {
        await this.postcode.clear();
        await this.postcode.blur();
    }
}