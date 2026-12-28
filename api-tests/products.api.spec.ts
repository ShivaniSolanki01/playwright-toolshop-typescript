import { test, expect, type APIRequestContext } from '@playwright/test';

// Product response structure
interface Product {
    id: string;
    name: string;
    price: number;
}

// Paginated API response
interface ProductResponse {
    current_page: number;
    data: Product[];
    per_page: number;
    total: number;
}

// Reusable product request
async function getProducts(
    request: APIRequestContext,
    params: Record<string, string> = {}
): Promise<ProductResponse> {
    const response = await request.get('/products', { params });

    expect(response.status()).toBe(200);

    const body: ProductResponse = await response.json();

    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    return body;
}

test.describe('Products API', () => {

    // 5. Response structure and data integrity
    test('product list contains valid and unique products',
        async ({ request }) => {
            const body = await getProducts(request);

            // Validate pagination
            expect(body.current_page).toBe(1);
            expect(body.per_page).toBeGreaterThan(0);
            expect(body.total).toBeGreaterThanOrEqual(body.data.length);
            expect(body.data.length).toBeLessThanOrEqual(body.per_page);

            // Validate product structure
            for (const product of body.data) {
                expect(product).toMatchObject({
                    id: expect.any(String),
                    name: expect.any(String),
                    price: expect.any(Number),
                });

                expect(product.id).toMatch(/\S/);
                expect(product.name).toMatch(/\S/);
                expect(product.price).toBeGreaterThan(0);
            }

            // Verify product IDs are unique
            const ids = body.data.map(product => product.id);

            expect(new Set(ids).size).toBe(ids.length);
        }
    );

    // 6. Dynamic request chaining and data consistency
    test('product details match the selected product',
        async ({ request }) => {
            const products = await getProducts(request);
            const selectedProduct = products.data[0];

            const response = await request.get(
                `/products/${selectedProduct.id}`
            );

            expect(response.status()).toBe(200);

            const product = await response.json();

            expect(product).toMatchObject({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
            });

            expect(product.description).toMatch(/\S/);
        }
    );

    // 7. Non-existent product
    test('non-existent product returns a not found error',
        async ({ request }) => {
            const invalidProductId = '00000000000000000000000000';

            const response = await request.get(
                `/products/${invalidProductId}`
            );

            expect(response.status()).toBe(404);

            const body = await response.json();

            expect(body.message).toMatch(/not found/i);
            expect(body).not.toHaveProperty('price');
        }
    );

    // 8. Successful product search
    test('search returns the requested product',
        async ({ request }) => {
            const searchTerm = 'Thor Hammer';

            const response = await request.get('/products/search', {
                params: {
                    q: searchTerm,
                },
            });

            expect(response.status()).toBe(200);

            const body: ProductResponse = await response.json();

            expect(Array.isArray(body.data)).toBe(true);
            expect(body.data.length).toBeGreaterThan(0);

            expect(body.data).toContainEqual(
                expect.objectContaining({
                    name: searchTerm,
                    id: expect.any(String),
                    price: expect.any(Number),
                })
            );
        }
    );

    // 9. Search with no matching products
    test('search returns an empty list for a non-existent product',
        async ({ request }) => {
            const searchTerm = `NoSuchProduct${Date.now()}`;

            const response = await request.get('/products/search', {
                params: {
                    q: searchTerm,
                },
            });

            expect(response.status()).toBe(200);

            const body: ProductResponse = await response.json();

            expect(body.data).toEqual([]);
            expect(body.total).toBe(0);
        }
    );

    // 10. Verify ascending price sorting
    test('products are sorted by price in ascending order',
        async ({ request }) => {
            const body = await getProducts(request, {
                sort: 'price,asc',
            });

            const actualPrices = body.data.map(
                product => product.price
            );

            expect(actualPrices.length).toBeGreaterThan(1);

            const expectedPrices = [...actualPrices].sort(
                (a, b) => a - b
            );

            expect(actualPrices).toEqual(expectedPrices);
        }
    );

});