import {test, expect, Locator} from '@playwright/test';

test("Verify to handle multiple dropdowns", async({page}) => {

await page.goto("https://testautomationpractice.blogspot.com/");

//select option from the dropdown 
const colordropdown : Locator =  page.locator('#colors>option');
//same as handledropdown methods 
//await colordropdown.selectOption(['Red', 'Green', 'Blue']);   //visible text and selecting directly by value
// by value atribute
//by label attribute 
// by indexing

await expect (colordropdown).toHaveCount(7);

console.log(colordropdown)  



})