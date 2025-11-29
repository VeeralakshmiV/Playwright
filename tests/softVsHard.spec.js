// soft assertion is like try except concept

import {test, expect} from '@playwright/test';

test('Soft Vs Hard Assertion', async ({page}) => {

    await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded' });            

    //Hard Assertion
    await expect(page).toHaveTitle('STORE123');  
    await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect(page.locator('.navbar-brand')).toBeVisible();

    //Soft Assertion
    await expect.soft(page).toHaveTitle('STORE123');  //failing
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/index.html');
    await expect.soft(page.locator('.navbar-brand')).toBeVisible();
})