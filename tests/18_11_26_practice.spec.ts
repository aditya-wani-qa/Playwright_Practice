import{test,expect,Locator} from '@playwright/test';

test("to verify the practice", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const nametag:Locator =  await page.locator('#name')
    await nametag.fill('Aditya Wani');

    await expect(nametag).toBeVisible();
    await expect(nametag).toHaveValue('Aditya Wani');
   
    const phoneTag:Locator = await page.locator('#phone')
    await phoneTag.fill('6260563549')
    await expect(phoneTag).toBeVisible();
    await expect(phoneTag).toHaveValue('6260563549');
    console.log('number is entered');

    //check the radio button now -----------------------------
     const radiobutton:Locator = await page.locator('#male')
     await radiobutton.check();

     

     //select the checkboxes now -----------------------------20/11/2026-------
     
     const weekdays:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

     for(const day of weekdays){
         const checkbox:Locator = await page.getByLabel(day);
         await checkbox.check();
        console.log(day + 'is checked');
     }

     //await page.locator('#country').selectoption('Brazil');

     //await page.waitForTimeout(3000);

     

    

})

