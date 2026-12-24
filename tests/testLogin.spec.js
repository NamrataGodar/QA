
import { test } from '@playwright/test';
import { LoginPage } from '../pageObject/login.po.js';

const testData = require('../fixtures/loginFixture.json');

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test.describe('ValidLogin Tests', () => {
    test('Login using valid username and password', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            testData.validUser.username,
            testData.validUser.password
        );

        await login.verifyValidLogin();
    });
});

test.describe('InvalidLogin Tests', () => {
    test('Login using invalid username and valid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.username, testData.validUser.password);
        await login.verifyInvalidLogin();
    });

    test('Login using valid username and invalid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.username, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    });

    test('Login using invalid username and invalid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.username, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    });

    test('Login using empty username and valid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login('', testData.validUser.password);
        await login.verifyInvalidLogin();
    });
});
