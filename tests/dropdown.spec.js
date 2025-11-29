const {test,expect} = require('@playwright/test');

test('Drop Down', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'domcontentloaded'});

    //Multiple ways to select option from the dropdown
    await page.locator('#country').selectOption({label:'India'});

    const element=page.locator("//label[@for='colors']");
    await element.scrollIntoViewIfNeeded();

    await page.waitForTimeout(5000);


})

