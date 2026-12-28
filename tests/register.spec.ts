import { test } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';
import { createCustomer } from '../test-data/registration-data';

test.describe('Customer registration', () => {

    // Positive test - Successful registration
    test('a new customer can register successfully', { tag: '@smoke' }, async ({ page }) => {
        const registration = new RegisterPage(page);
        const customer = createCustomer();

        await registration.goto();
        await registration.register(customer);

        await registration.expectLogin();
    });

    // Negative test - Existing email address
    test('registration rejects an existing email address', async ({ page }) => {
        const registration = new RegisterPage(page);
        const existing = createCustomer();

        // Register the original customer
        await test.step('Register the original customer', async () => {
            await registration.goto();
            await registration.register(existing);

            await registration.expectLogin();
        });

        // Attempt registration with the same email
        await test.step('Submit the same email with a new password', async () => {
            await registration.goto();

            await registration.register({
                ...createCustomer(),
                email: existing.email,
            });

            await registration.expectDuplicateEmail();
        });
    });

});