import {test, expect, Locator} from '@playwright/test'

test("Verify the xpath Axes", async ({page})=> {

    expect(await page.goto("https://www.w3schools.com/html/html_tables.asp"))

    const axes:Locator = page.locator("//th[text()='Company']");

    await expect(axes).toHaveText("Company");


 
})