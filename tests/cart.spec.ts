import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/cart.page';

test.describe('Shopping Cart', () => {
    let cartPage: CartPage;
    let productName: string;

    test.beforeEach(async ({ page }) => {
        cartPage = new CartPage(page);

        await cartPage.goto();
        productName = await cartPage.selectFirstProduct();
    });

    test('user can add a product and update its quantity in the cart', { tag: '@smoke' }, async ({ page }) => {
        // Increase quantity and add product
        await cartPage.increaseProductQuantity();
        await cartPage.addProductToCart();
        await cartPage.openCart();

        // Verify product and initial quantity
        await expect(cartPage.productTitle).toHaveText(productName);
        await expect(cartPage.cartQuantity).toHaveValue('2');

        // Update quantity
        await cartPage.updateCartQuantity(1);

        // Verify updated quantity
        await expect(cartPage.cartQuantity).toHaveValue('1');

        await expect(
            page.getByText('Product quantity updated.')
        ).toBeVisible();
    });

    test('user can remove a product from the cart', async () => {
        // Add product to cart
        await cartPage.addProductToCart();
        await cartPage.openCart();

        // Verify product exists
        await expect(cartPage.productTitle).toHaveText(productName);

        // Remove product
        await cartPage.removeProduct();

        // Verify cart is empty
        await expect(cartPage.productTitle).toHaveCount(0);
        await expect(cartPage.emptyCartMessage).toBeVisible();
    });

    test('cart total updates correctly when quantity changes', async () => {
        // Add product to cart
        await cartPage.addProductToCart();
        await cartPage.openCart();

        // Verify initial quantity
        await expect(cartPage.cartQuantity).toHaveValue('1');

        // Retrieve actual unit price
        const unitPrice = await cartPage.getUnitPrice();
        const quantity = 3;

        expect(unitPrice).toBeGreaterThan(0);

        // Calculate expected total
        const expectedTotal = `$${(unitPrice * quantity).toFixed(2)}`;

        // Update quantity
        await cartPage.updateCartQuantity(quantity);

        // Verify quantity and calculated totals
        await expect(cartPage.cartQuantity).toHaveValue(
            quantity.toString()
        );

        await expect(cartPage.linePrice).toHaveText(expectedTotal);
        await expect(cartPage.cartTotal).toHaveText(expectedTotal);
    });
});