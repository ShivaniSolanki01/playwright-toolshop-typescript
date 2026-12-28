import { test } from '@playwright/test';
import { ProductPage } from '../pages/product.page';

test.describe('Product Details', () => {

    test('user can open a product and view its details', async ({ page }) => {
        await page.goto('/');

        // Select the first product from the inventory
        const firstProduct = page.getByTestId('product-name').first();

        await firstProduct.waitFor({ state: 'visible' });

        // Store the product name before opening it
        const expectedProductName = (await firstProduct.innerText()).trim();

        // Open product details
        await firstProduct.click();

        // Verify the product details page
        const productPage = new ProductPage(page);

        await productPage.verifyProductDetails(expectedProductName);
    });

});