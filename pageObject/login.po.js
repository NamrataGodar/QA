const {expect} = require('@playwright/test');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '#email';  // # is a css selector for id, and // is an xpath selector
        this.passwordInput='//input[@placeholder="Password"]';
        this.loginButton = '//button[@id="submit"]';
        this.logOut = '//button[@id="logout"]';
        this.loginValidation = '//p[contains(text(),"Click on any contact to view the Contact Details")]';
        this.alertMessage = '//span[@id="error"]';
    }

    async login(username, password) {  // parameterized function to accept username and password
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    }

    async verifyValidLogin() {
        await expect(this.page.locator(this.logOut)).toBeVisible();
        await expect(this.page.locator(this.loginValidation)).toHaveText('Click on any contact to view the Contact Details');
    }

    async verifyInvalidLogin() {
        const InvalidLogin=await this.page.locator(this.alertMessage);
        await expect(InvalidLogin).toHaveText('Incorrect username or password');
    }
};  