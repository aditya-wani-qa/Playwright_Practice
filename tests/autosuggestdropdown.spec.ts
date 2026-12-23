import{test,expect,Locator} from '@playwright/test';

test("verify the auto suggested dropdown", async({page})=> {

await page.goto("https://www.amazon.in/");

page.locator('.a-button-text').click();

const searchBox: Locator = page.locator('#twotabsearchtextbox');
await searchBox.fill("mobile");

await page.waitForTimeout(5000);

//now to capture the autosuggest dropdown options

//now to capture the suggested elements so freeze the scren to get locator - SHIFT+CTRL+P. to emulate fouse
const dropdown = await page.locator('#sac-suggestion-row-1').click();

 //const options = await dropdown.count();

 //console.log(options);




})