import { test, expect } from '../fixtures/checkout.fixture';
import { checkoutData, createTestCard } from '../test-data/checkout-data';

// Missing payment method
test('user cannot proceed without selecting a payment method', async ({ payment }) => {
    await expect(payment.method).toHaveValue('');

    await expect(payment.checkButton).toBeVisible();
    await expect(payment.checkButton).toBeDisabled();

    await expect(payment.success).toBeHidden();
});

// Credit card validation
test.describe('Credit Card Payment', () => {

    test.beforeEach(async ({ payment }) => {
        await payment.selectMethod('Credit Card');
    });

    test('rejects an invalid card number format', async ({ payment }) => {
        await payment.fillCard({
            ...createTestCard(),
            number: '1234',
        });

        await expect(payment.invalidCard).toBeVisible();
        await expect(payment.checkButton).toBeDisabled();
    });

    test('rejects an expired credit card', async ({ payment }) => {
        const expiry = `12/${new Date().getFullYear() - 1}`;

        await payment.fillCard({
            ...createTestCard(),
            expiry,
        });

        await expect(payment.invalidCard).toBeHidden();
        await expect(payment.expiredCard).toBeVisible();
        await expect(payment.checkButton).toBeDisabled();
    });

});

// Bank transfer validation
test('Bank Transfer requires an account number', async ({ payment }) => {
    const bank = checkoutData.bankTransfer;

    await payment.selectMethod(bank.method);

    await payment.field(/bank name/i).fill(bank.bankName);
    await payment.field(/account name/i).fill(bank.accountName);

    const number = payment.field(/account number/i);

    // Leave account number empty
    await number.focus();
    await number.blur();

    await expect(number).toHaveValue('');
    await expect(payment.checkButton).toBeVisible();
    await expect(payment.checkButton).toBeDisabled();

    // Enter account number
    await number.fill(bank.accountNumber);
    await number.blur();

    await expect(payment.checkButton).toBeEnabled();
});

// Buy Now Pay Later - Data-driven testing
test.describe('Buy Now Pay Later', () => {
    const plan = checkoutData.buyNowPayLater;

    for (const months of plan.instalments) {
        test(`user can select ${months} monthly instalments`, async ({ payment }) => {
            await payment.selectMethod(plan.method);

            await expect(payment.instalments).toBeVisible();

            await payment.selectInstalment(months);

            await expect(payment.checkButton).toBeEnabled();
        });
    }
});

// Gift card validation
test('Gift Card requires a validation code', async ({ payment }) => {
    const giftCard = checkoutData.giftCard;

    // Select Gift Card payment method
    await payment.selectMethod(giftCard.method);

    // Locate gift card fields
    const cardNumber = payment.field(/gift card number/i);
    const validationCode = payment.field(/validation code/i);

    // Verify gift card fields are displayed
    await expect(cardNumber).toBeVisible();
    await expect(validationCode).toBeVisible();

    // Enter gift card number
    await cardNumber.fill(giftCard.cardNumber);

    // Leave validation code empty
    await validationCode.focus();
    await validationCode.blur();

    // Verify payment is prevented
    await expect(cardNumber).toHaveValue(giftCard.cardNumber);
    await expect(validationCode).toHaveValue('');
    await expect(payment.checkButton).toBeVisible();
    await expect(payment.checkButton).toBeDisabled();

    // Enter validation code
    await validationCode.fill(giftCard.validationCode);
    await validationCode.blur();

    // Verify payment becomes available
    await expect(validationCode).toHaveValue(giftCard.validationCode);
    await expect(payment.checkButton).toBeEnabled();
});