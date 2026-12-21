// import { test, expect } from '@playwright/test';

// test('login test', async ({ page }) => {
//     await page.goto('https://example.com/login');

//     await page.type('#username', 'testuser');
//     await page.type('#password', 'password123');
//     await page.click('#login-button');
// });
// test('invalid login test', async ({ page }) => {
//     await page.goto('https://example.com/login');
//     await page.type('#username', 'invaliduser');
//     await page.type('#password', 'invalidpassword');
//     await page.click('#login-button');
// });
// test('Invalid login test', async ({ page }) => {
//     await page.goto('https://example.com/login');
//     await page.type('#username', 'validuser');
//     await page.type('#password', 'invalidpassword');
//     await page.click('#login-button');
//     await expect(page.locator('.error-message')).toHaveText('Invalid username or password');
// });
// test('Invalid Login Test', async ({ page }) => {
//     await page.goto('https://example.com/login');
//     await page.type('#username', 'invaliduser');
//     await page.type('#password', 'validpassword');
//     await page.click('#login-button');
//     await expect(page.locator('.error-message')).toHaveText('Invalid username or password');
// });