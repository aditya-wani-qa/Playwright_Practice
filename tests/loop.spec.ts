import {test,expect,Locator} from '@playwright/test'

test("Verify the loop in xpath", async ({page})=> 
    {

        await expect(page.goto("https://testautomationpractice.blogspot.com/"))

for(let i = 0 ; i<=5; i++){ //loopin throgh the button as it will click the button 5 times based on the attribute of the button

    let button:Locator = page.locator("//button[@class='start' or @class='stop']");


    await button.click();  //clicking the button 

    await page.waitForTimeout(2000);  
}

    })