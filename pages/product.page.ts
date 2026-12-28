import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productName = page.getByRole('heading', { level: 1 });
        this.productPrice = page.getByText(/^\$\d+\.\d{2}$/);
        this.addToCartButton = page.getByTestId('add-to-cart');
    }

    async verifyProductDetails(expectedName: string): Promise<void> {
        await expect(this.productName).toHaveText(expectedName);
        await expect(this.productPrice).toBeVisible();
        await expect(this.addToCartButton).toBeVisible();
    }
}