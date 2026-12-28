import { test, expect } from '@playwright/test';
import { users } from '../test-data/users';

test.describe('Authentication API', () => {

    // 1. Authenticate and verify customer identity
    test('valid login returns a token and authenticated customer profile',
        async ({ request }) => {
            const response = await request.post('/users/login', {
                data: {
                    email: users.validUser.email,
                    password: users.validUser.password,
                },
            });

            expect(response.status()).toBe(200);

            const body = await response.json();

            expect(typeof body.access_token).toBe('string');
            expect(body.access_token.trim().length).toBeGreaterThan(0);
            expect(body.token_type).toMatch(/^bearer$/i);
            expect(body.expires_in).toBeGreaterThan(0);

            // Use the generated token to access a protected endpoint
            const profileResponse = await request.get('/users/me', {
                headers: {
                    Authorization: `Bearer ${body.access_token}`,
                },
            });

            expect(profileResponse.status()).toBe(200);

            const profile = await profileResponse.json();

            expect(profile.email).toBe(users.validUser.email);
            expect(profile.first_name).toMatch(/\S/);
            expect(profile.last_name).toMatch(/\S/);
            expect(profile).not.toHaveProperty('password');
        }
    );

    // 2. Invalid credentials
    test('invalid credentials are rejected', async ({ request }) => {
        const response = await request.post('/users/login', {
            data: {
                email: users.invalidUser.email,
                password: users.invalidUser.password,
            },
        });

        expect(response.status()).toBe(401);

        const body = await response.json();

        expect(body).not.toHaveProperty('access_token');
        expect(body).not.toHaveProperty('token_type');
    });

    // 3. Missing credentials
    test('missing credentials are rejected', async ({ request }) => {
        const response = await request.post('/users/login', {
            data: {},
        });

        expect(response.status()).toBe(401);

        const body = await response.json();

        expect(body).not.toHaveProperty('access_token');
        expect(body).not.toHaveProperty('token_type');
    });

    // 4. Unauthenticated access
    test('customer profile requires authentication', async ({ request }) => {
        const response = await request.get('/users/me');

        expect(response.status()).toBe(401);

        const body = await response.json();

        expect(body).not.toHaveProperty('email');
        expect(body).not.toHaveProperty('password');
        expect(body).not.toHaveProperty('access_token');
    });

});