/*

In tracer view u've to se t test:"on" in playwright.config.js
or while running u've to run like below:
npx playwright test --trace on tracing.spec.js --project=chromium --headed

*/

// const { test, expect } = require('@playwright/test');
import {test, expect, chromium } from '@playwright/test';

test('Locator Example - Start Camera Button', async ({  }) => {

    const browser = await chromium.launch({
    headless: false
  });
  // Grant camera permissions
  const context = await browser.newContext({
    permissions: ['camera']
  });
  const page = await context.newPage();

 await page.goto('https://test.d1p7udkpom0esk.amplifyapp.com/', { waitUntil: 'domcontentloaded' });
  
  console.log("Chrome successfully opened");
  
  const pagetitle = await page.title();
  console.log(`Page title is: ${pagetitle}`);

  // const startCameraBtn = page.locator('#start-camera');
  // await startCameraBtn.click();

  await page.getByRole('button', { name: 'Start Camera' }).click();
  console.log("Start Camera button clicked successfully");

 await page.waitForSelector('#capture-photo', { state: 'visible', timeout: 50000 });

const captureBtn = page.getByRole('button', { name: 'Capture Photo' });

await expect(captureBtn).toBeVisible({});
await expect(captureBtn).toBeEnabled({});

await captureBtn.click();
console.log("Photo captured successfully");

  await page.waitForTimeout(3000); 
})



