import { Page, Locator, expect } from '@playwright/test';

export class OrderCompletePage {
    readonly orderConfirmation: Locator;
    readonly invoiceMessage: Locator;

    constructor(page: Page) {
        this.orderConfirmation = page.getByText(
            /thanks for your order!/i
        );

        this.invoiceMessage = page.getByText(
            /your invoice number is/i
        );
    }

    // Verify successful order confirmation
    async verifyOrderConfirmation(): Promise<void> {
        await expect(this.orderConfirmation).toBeVisible();
    }

    // Verify dynamically generated invoice number
    async verifyInvoiceNumber(): Promise<void> {
        await expect(this.invoiceMessage).toBeVisible();

        await expect(this.invoiceMessage).toContainText(
            /your invoice number is\s+INV-\d+\b/i
        );
    }
}