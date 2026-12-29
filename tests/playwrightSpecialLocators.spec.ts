import {test, expect} from '@playwright/test';

test('Playwright special locators', async function ({browser}) {

    const locators = {
        homePage: {
        header: {
            title: 'h1[align="center"]',
        }
    }
    }

    const expectedtexts = {
        homePage: {
            header: {
                title: 'Protractor Tutorial',
                by: 'by QAClick Academy',
                desc1: 'This is a demo eCommerce web appplication developed using Angular 5',
                desc2: 'Be assured that product you ordered'
            }
        }
    }



    const browserContext = await browser.newContext({
        recordVideo: {dir: 'test-results/video/'}       
    });
    const page = await browserContext.newPage();
    const URL = "https://rahulshettyacademy.com/angularpractice/";
    await page.goto(URL);
    await expect(page).toHaveTitle('ProtoCommerce');
    await expect(page).toHaveURL(URL);
    await expect(page.locator(locators.homePage.header.title)).toHaveText(expectedtexts.homePage.header.title);
    await expect(page.getByText(expectedtexts.homePage.header.by)).toBeVisible();
    await expect(page.getByText(expectedtexts.homePage.header.by)).toContainText(expectedtexts.homePage.header.by);
    expect(await page.getByText(expectedtexts.homePage.header.desc1).isVisible()).toBeTruthy();
    await expect(page.getByText(expectedtexts.homePage.header.desc1)).toContainText(expectedtexts.homePage.header.desc1);
    await expect(page.getByText(expectedtexts.homePage.header.desc2)).toBeVisible();
    await expect(page.getByText(expectedtexts.homePage.header.desc2)).toContainText(expectedtexts.homePage.header.desc2);
    await expect(page.locator('label', {hasText: 'Name'})).toBeVisible();
    const nameInput = page.locator('.form-group').filter({hasText: 'Name'}).getByRole('textbox');
    await nameInput.fill('HelloNick');
    await expect(page.locator('label', {hasText: 'Email'})).toBeVisible();
    const emailInput = page.locator('.form-group').filter({hasText: 'Email'}).getByRole('textbox');
    await emailInput.fill('helloNick@yopmail.com');
    await expect(page.getByLabel('Password')).toBeVisible();
    await page.getByLabel('Password').fill('Refund@123');
    await expect(page.getByLabel('Check me out if you Love IceCreams!').isVisible()).toBeTruthy();
    const checkBox = page.getByLabel('Check me out if you Love IceCreams!');
    await checkBox.check();
    await expect(checkBox).toBeChecked();
    await expect(page.getByText('Gender', {exact: true})).toBeVisible();
    const gender = page.locator('.form-group').filter({hasText: 'Gender'}).getByRole('combobox');
    await gender.selectOption('Female');
    await expect(gender.locator('option:checked')).toHaveText('Female');
    await expect(page.locator('label', {hasText: 'Student'})).toBeVisible();
    const radioBtn = page.locator('.form-group').filter({hasText: 'Student'}).getByRole('radio').nth(0);
    await radioBtn.check();
    expect(radioBtn.isChecked()).toBeTruthy();
    await expect(page.locator('.form-group').filter({hasText: 'Employed'}).getByRole('radio').nth(1)).not.toBeChecked();``
    // await page.waitForTimeout(3000);
    await browser.close();
});