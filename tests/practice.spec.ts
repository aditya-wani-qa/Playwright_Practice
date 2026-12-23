import{test, expect, Locator } from '@playwright/test';

test('testing the ability to remember how to write the test case', async({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#name'). fill('Aditya')

    const radiobutton: Locator = page.locator('#male')

     await expect(radiobutton).toBeVisible();
     await expect(radiobutton).toBeEnabled();
     await radiobutton.check();
     await expect(radiobutton.isChecked());

    console.log('yes it is checked ');
        
    //now to check the checkboxes 

    const checkboxes: Locator = page.locator('#sunday,#saturday');
    checkboxes.check();

    expect(checkboxes.isChecked());
    console.log('yes it is checked ');  

})

