import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { PaymentPage } from '../pages/payment.page';
import { checkoutData } from '../test-data/checkout-data';
import { users } from '../test-data/users';

// Define custom fixture types
type CheckoutFixtures = {
    checkout: CheckoutPage;
    payment: PaymentPage;
};

// Extend Playwright's built-in test
export const test = base.extend<CheckoutFixtures>({

    // Prepare cart, login and billing address
    checkout: async ({ page }, use) => {
        const cart = new CartPage(page);

        // Open website and select product
        await cart.goto();

        const name = await cart.selectFirstProduct();

        // Add product and open cart
        await cart.addProductToCart();
        await cart.openCart();

        // Verify selected product
        await expect(
            page.getByTestId('product-title')
        ).toHaveText(name);

        // Sign in
        const checkout = new CheckoutPage(page);

        await checkout.signIn(
            users.validUser.email,
            users.validUser.password
        );

        // Complete billing address
        await checkout.completeBilling(checkoutData);

        // Provide checkout page to the test
        await use(checkout);
    },

    // Prepare payment page using checkout fixture
    payment: async ({ page, checkout }, use) => {
        await checkout.continueButton.click();

        const payment = new PaymentPage(page);

        await expect(payment.method).toBeVisible();

        // Provide payment page to the test
        await use(payment);
    },
});

export { expect };