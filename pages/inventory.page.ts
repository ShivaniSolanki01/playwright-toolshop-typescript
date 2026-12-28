import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly products: Locator;
    readonly results: Locator;
    readonly noResults: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.getByTestId('search-query');
        this.searchButton = page.getByTestId('search-submit');
        this.products = page.getByTestId('product-name');

        this.results = page.locator(
            '[data-test="search_completed"] [data-test="product-name"]'
        );

        this.noResults = page.getByText(
            'There are no products found.',
            { exact: true }
        );
    }

    async goto(): Promise<void> {
        await this.page.goto('/', {
            waitUntil: 'domcontentloaded',
        });

        await expect(this.products.first()).toBeVisible();
    }

    async search(word: string): Promise<void> {
        await this.searchBox.fill(word);
        await this.searchButton.click();

        await expect(
            this.page.getByTestId('search_completed')
        ).toBeVisible();
    }
}