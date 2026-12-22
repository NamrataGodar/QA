import { test } from '@playwright/test';
import { LoginPage } from '../PageObject/login.po.js';
const testData = require('../fixtures/loginFixture.json');
import { ContactPage } from '../PageObject/contact.po.js';
import {
    authenticateUser,
    createEntity,
    validateEntity,
    getEntity,
    deleteEntity
} from '../utils/helper.spec.js';
const contactTestData = require('../fixtures/contactFixture.json');

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(testData.validUser.username, testData.validUser.password);
    await login.verifyValidLogin();

});

test.describe('Contact testcases', () => {
    test('Contact Add Test', async ({ page, request }) => {
        const contactData = contactTestData.contact;
        const contact = new ContactPage(page);
        await contact.contactAdd(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );

        await contact.viewContact(
            contactData.firstName,
            contactData.lastName
        );

        await contact.validateContactCreated(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        const id = await getEntity(accessToken, '/contacts', '200', { request });
        await deleteEntity(accessToken, `/contacts/${id}`, { request });
        await validateEntity(accessToken, `/contacts/${id}`, '404', { request });
    });


    test('Contact Edit Test', async ({ page }) => {
        const Data = {
            firstName: "Namrata",
            lastName: "Godar",
            dateOfBirth: "2004-01-01",
            email: "namratagodar@gmail.com",
            phone: "9876512345",
            address: "Kathmandu",
            city: "Kathmandu",
            state: "Bagmati",
            postal: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        const editedData = {
            ...Data,
            firstName: contactTestData.contactEdit.firstName
        };

        await contact.contactAdd(
            Data.firstName,
            Data.lastName,
            Data.dateOfBirth,
            Data.email,
            Data.phone,
            Data.address,
            Data.city,
            Data.state,
            Data.postal,
            Data.country
        );

        await contact.viewContact(Data.firstName, Data.lastName);

        await contact.contactEdit(editedData);

        await contact.validateContactEdited(
            editedData.firstName,
            editedData.lastName
        );
    });


    test('Contact Delete Test', async ({ page, request }) => {
        const Data = {
            firstName: "Namrata",
            lastName: "Godar",
            dateOfBirth: "2004-01-01",
            email: "namratagodar@gmail.com",
            phone: "9876512345",
            address: "Kathmandu",
            city: "Kathmandu",
            state: "Bagmati",
            postal: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        page.reload();
        await contact.viewContact(Data.firstName, Data.lastName);
        const id = await getEntity(accessToken, '/contacts', '200', { request });
        await deleteEntity(accessToken, `/contacts/${id}`, { request });
        await validateEntity(accessToken, `/contacts/${id}`, '404', { request });
    });
});
