
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { users } from '../test-data/users';

test.describe('Login functionality', () => {

    test('valid user can log in', { tag: '@smoke' }, async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(
            users.validUser.email,
            users.validUser.password
        );

        await expect(page).toHaveURL(/account/);
    });

    test('invalid credentials are rejected', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(
            users.invalidUser.email,
            users.invalidUser.password
        );

        await expect(loginPage.errorMessage)
            .toHaveText('Invalid email or password');
    });

    test('empty credentials show validation errors', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.submitLogin();

        await expect(loginPage.emailError).toBeVisible();
        await expect(loginPage.passwordError).toBeVisible();
    });

});
