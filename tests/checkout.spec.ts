import { test, expect } from '../fixtures/checkout.fixture';
import { OrderCompletePage } from '../pages/order.complete.page';
import { checkoutData } from '../test-data/checkout-data';

test.describe('Checkout', () => {

    // Positive test - Complete E2E purchase
    test('user can complete an order using Cash on Delivery', { tag: '@smoke' }, async ({ payment, page }) => {
        await payment.selectMethod(checkoutData.paymentMethod);

        await expect(payment.checkButton).toBeEnabled();

        // Complete payment
        await payment.checkButton.click();

        await expect(payment.success).toBeVisible();

        // Confirm order
        await payment.confirmButton.click();

        await expect(payment.confirmButton).toBeHidden({
            timeout: 10000,
        });

        // Verify order confirmation and invoice
        const order = new OrderCompletePage(page);

        await order.verifyOrderConfirmation();
        await order.verifyInvoiceNumber();
    });

    // Negative test - Missing postal code
    test('user cannot proceed without a postal code', async ({ page, checkout }) => {
        await checkout.clearPostcode();

        await expect(checkout.postcode).toHaveValue('');
        await expect(checkout.continueButton).toBeDisabled();

        await expect(
            page.getByTestId('payment-method')
        ).toBeHidden();
    });

});