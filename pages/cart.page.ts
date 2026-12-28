import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly products: Locator;
    readonly addToCartButton: Locator;
    readonly increaseQuantityButton: Locator;
    readonly cartButton: Locator;
    readonly cartQuantity: Locator;
    readonly productTitle: Locator;
    readonly removeButton: Locator;
    readonly emptyCartMessage: Locator;
    readonly productPrice: Locator;
    readonly linePrice: Locator;
    readonly cartTotal: Locator;

    constructor(page: Page) {
        this.page = page;

        this.products = page.getByTestId('product-name');
        this.addToCartButton = page.getByTestId('add-to-cart');
        this.increaseQuantityButton = page.getByTestId('increase-quantity');
        this.cartButton = page.getByTestId('nav-cart');
        this.cartQuantity = page.getByTestId('product-quantity');
        this.productTitle = page.getByTestId('product-title');
        this.removeButton = page.locator('table a.btn-danger');

        this.emptyCartMessage = page.getByText(
            'The cart is empty. Nothing to display.',
            { exact: true }
        );

        this.productPrice = page.getByTestId('product-price');
        this.linePrice = page.getByTestId('line-price');
        this.cartTotal = page.getByTestId('cart-total');
    }

    async goto(): Promise<void> {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded',
        });
    }

    async selectFirstProduct(): Promise<string> {
        const firstProduct = this.products.first();

        const name = (await firstProduct.innerText()).trim();

        await firstProduct.click();

        return name;
    }

    async increaseProductQuantity(): Promise<void> {
        await this.increaseQuantityButton.click();
    }

    async addProductToCart(): Promise<void> {
        await this.addToCartButton.click();

        await expect(
            this.page.getByText('Product added to shopping cart.')
        ).toBeVisible();
    }

    async openCart(): Promise<void> {
        await this.cartButton.click();
        await expect(this.page).toHaveURL(/checkout/);
    }

    async updateCartQuantity(quantity: number): Promise<void> {
        await this.cartQuantity.fill(quantity.toString());
        await this.cartQuantity.press('Enter');
    }

    async removeProduct(): Promise<void> {
        await this.removeButton.click();
    }

    async getUnitPrice(): Promise<number> {
        const priceText = await this.productPrice.innerText();

        return Number(priceText.replace('$', '').trim());
    }
}