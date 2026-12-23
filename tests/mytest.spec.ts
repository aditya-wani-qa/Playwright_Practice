import {test, expect} from '@playwright/test';

test("Verify Page title", async({page}) => {

   await page.goto("https://www.flipkart.com/");

  let title:string = await page.title();
 console.log("title : ",title)

 await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");



})


