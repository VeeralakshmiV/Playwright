/*
Locators (Built-in Element Locators) :
page.get_by_role() to locate by explicit and implicit accessibility attributes.
page.get_by_text() to locate by text content.
page.get_by_label() to locate a form control by associated label's text.
page.get_by_placeholder() to locate an input by placeholder.
page.get_by_alt_text() to locate an element, usually image, by its text alternative.
page.get_by_title() to locate an element by its title attribute.
page.get_by_test_id() to locate an element based on its data-testid attribute (other attributes can be configured).

*/


const {test,expect} = require('@playwright/test');

test('Locator Built-in Element Test', async ({ page }) => {
  
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  const  logo=await page.getByAltText('company-branding');
  await expect(logo).toBeVisible();
  console.log("Logo is visible");

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').type('admin123');

  await page.getByRole('button', { type: 'submit' }).click();

  await page.waitForLoadState('domcontentloaded');

  await page.getByText('John Doe').waitFor();
  const dashboardHeader= await page.getByText('John Doe');
  await expect(dashboardHeader).toBeVisible();
   // or can write as below
  //  await expect(await page.getByText('John Doe')).toBeVisible();

//     or can write as below
    const name=await page.locator('xpath=//p[@class="oxd-userdropdown-name"]').textContent();
    await expect(await page.getByText(name)).toBeVisible();

  console.log("Login is successful and Dashboard is visible");

})