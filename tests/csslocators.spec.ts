import{test,expect,Locator} from '@playwright/test'

test("Verify the css locators", async({page}) => {

    expect (await page.goto("https://demowebshop.tricentis.com/"));

    const searchfield:Locator =(page.locator("//input[@id='small-searchterms']"));

   await searchfield.fill("aditya");

   await page.waitForTimeout(5000);

})