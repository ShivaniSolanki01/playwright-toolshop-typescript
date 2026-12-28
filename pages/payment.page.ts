import { expect, type Page, type Locator } from '@playwright/test';
import type { TestCard } from '../test-data/checkout-data';

export class PaymentPage {
    // Payment locators
    readonly method: Locator;
    readonly checkButton: Locator;
    readonly success: Locator;
    readonly confirmButton: Locator;

    // Credit card validation locators
    readonly invalidCard: Locator;
    readonly expiredCard: Locator;

    // Buy Now Pay Later locator
    readonly instalments: Locator;

    constructor(private readonly page: Page) {
        this.method = page.getByTestId('payment-method');

        this.checkButton = page.getByRole('button', {
            name: /^check payment$/i,
        });

        this.success = page.getByText(
            /payment was successful/i
        );

        this.confirmButton = page.getByRole('button', {
            name: /^confirm$/i,
        });

        this.invalidCard = page.getByText(
            'Invalid card number format.',
            { exact: true }
        );

        this.expiredCard = page.getByText(
            'Expiration date must be in the future.',
            { exact: true }
        );

        this.instalments = page.locator('select').filter({
            has: page.locator('option').filter({
                hasText: /^\s*\d+\s+month/i,
            }),
        });
    }

    // Reusable payment field locator
    field(name: RegExp): Locator {
        return this.page.getByLabel(name)
            .or(this.page.getByPlaceholder(name));
    }

    // Select and verify payment method
    async selectMethod(name: string): Promise<void> {
        await this.method.selectOption({ label: name });

        await expect(
            this.method.locator('option:checked')
        ).toHaveText(name);
    }

    // Enter credit card details
    async fillCard(card: TestCard): Promise<void> {
        await this.field(/card number/i).fill(card.number);
        await this.field(/expir|MM\/YYYY/i).fill(card.expiry);
        await this.field(/CVV/i).fill(card.cvv);

        const holder = this.field(/card\s*holder|name on card/i);

        await holder.fill(card.holder);
        await holder.blur();
    }

    // Select and verify monthly instalment
    async selectInstalment(months: number): Promise<void> {
        const label = new RegExp(
            '^\\s*' + months + '\\s+month',
            'i'
        );

        const option = this.instalments
            .locator('option')
            .filter({ hasText: label });

        await expect(option).toHaveCount(1);

        await this.instalments.selectOption({
            label: (await option.innerText()).trim(),
        });

        await expect(
            this.instalments.locator('option:checked')
        ).toHaveText(label);
    }
}