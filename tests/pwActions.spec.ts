import {test, expect, Locator} from '@playwright/test';


// text box/ text input/ how to handle he assertions when we enter the value in text box
test("Verify all the actions in Playwright", async({page})=> {

 await page.goto("https://testautomationpractice.blogspot.com/");

 const textbox : Locator= page.locator('#name');

 await expect(textbox).toBeVisible(); //tobevisible is used to check the visibility of the elemeent
 await expect(textbox).toBeEnabled(); //check that the element is enable or not (this all are assertions)

 const maxlength : string|null = await textbox.getAttribute("maxlength");

 expect(maxlength).toBe("15"); //checked the maxlength is correct or not 

 await textbox.fill("Aditya wani");

 const inputvalue:string = await textbox.inputValue();

 expect(inputvalue).toBe("Aditya wani");

 console.log (inputvalue);


 //2. Now we will check the radio buttons 

test.only("To verify the radio buttons in Playwright", async({page}) => {

     await page.goto("https://testautomationpractice.blogspot.com/")

     const radiobutton:Locator = page.locator('#male')

     await expect(radiobutton).toBeVisible();
     await expect(radiobutton).toBeEnabled();
     await radiobutton.check();
     await expect(radiobutton.isChecked());


     await page.waitForTimeout(5000);

})

 


})