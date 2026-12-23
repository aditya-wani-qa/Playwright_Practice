import{test, expect, Locator} from '@playwright/test';

test("Verfiy playwright Locators", async({page})=> {

   await page.goto("https://demo.nopcommerce.com/");

   


const logo = page.locator("//img[@alt='nopCommerce demo store']");

await expect(logo).toBeVisible();


})