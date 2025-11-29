import { test, expect } from "@playwright/test";

test("Login & Logout on Demoblaze", async ({ page }) => {

  await page.goto("https://www.demoblaze.com/", { waitUntil: 'domcontentloaded' });

  // Open login modal
  await page.click("#login2");
  await page.waitForSelector("#loginusername", { state: "visible" });

  // Enter credentials
  await page.fill("#loginusername", "kousi");
  await page.fill("#loginpassword", "kousi@123");


  await page.getByRole('button', { name: 'Log in' }).click();

  const logoutLink = page.getByRole('link', { name: 'Log out' });
  await expect(logoutLink).toBeVisible({ timeout: 10000 });
  await logoutLink.click();

  await page.waitForTimeout(1000);


});