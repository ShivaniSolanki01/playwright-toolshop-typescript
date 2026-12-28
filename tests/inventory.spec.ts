import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventory.page';

test.describe('Inventory - Product Search', () => {

    test('search shows matching products', { tag: '@smoke' }, async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.goto();
        await inventoryPage.search('ham');

        await expect(
            inventoryPage.results.filter({ hasText: 'Thor Hammer' })
        ).toBeVisible();
    });

    test('search with no match shows a message', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.goto();
        await inventoryPage.search('abc');

        await expect(
            page.getByText("0 products found for 'abc'", { exact: true })
        ).toBeVisible();

        await expect(inventoryPage.noResults).toHaveText(
            'There are no products found.'
        );
    });

    test('search finds a product by its full name', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.goto();
        await inventoryPage.search('Thor Hammer');

        await expect(
            inventoryPage.results.filter({ hasText: 'Thor Hammer' })
        ).toBeVisible();
    });

    test('search returns matching products regardless of letter casing', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.goto();
        await inventoryPage.search('ham');

        await expect(inventoryPage.results.first()).toBeVisible();

        const lowercaseResults = (
            await inventoryPage.results.allTextContents()
        ).map(name => name.trim()).sort();

        await inventoryPage.goto();

        await inventoryPage.search('HAM');

        await expect(inventoryPage.results.first()).toBeVisible();

        const uppercaseResults = (
            await inventoryPage.results.allTextContents()
        ).map(name => name.trim()).sort();

        expect(uppercaseResults).toEqual(lowercaseResults);
    });

});