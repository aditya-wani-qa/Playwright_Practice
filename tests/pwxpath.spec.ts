import {test,expect,Locator} from '@playwright/test';

test("Xpath testing", async({page})=> {

  expect(await page.goto("https://demowebshop.tricentis.com/"));

//absolute xpath - it directly displays from the starting element of the dom tree html1/html2/......

//relative xpath
const logo = page.locator("//img[@alt='Tricentis Demo Web Shop']")
await expect(logo).toBeVisible();
})