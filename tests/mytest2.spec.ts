import {test, expect} from '@playwright/test';

test("verify my new title", async({page}) => {

   await page.goto ("https://www.hotstar.com/in/onboarding/profile");

   let title:string = await page.title();
   console.log("my new title :",title);

    await expect(page).toHaveTitle("JioHotstar - Watch TV Shows, Movies, Specials, Live Cricket & Football");
});