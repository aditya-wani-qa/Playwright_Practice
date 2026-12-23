import {test,expect, Locator} from '@playwright/test';

test("practice the assignemnet", async({page}) => {

await page.goto("https://bstackdemo.com/");

await page.locator('Select').selectOption('Lowest to highest');

//list of product price elements 

const price= await page.locator('.shelf-item__price .val').allTextContents();
console.log('pricescount', price);

const names= await page.locator('.shelf-item__title .val').allTextContents();
console.log('namescount', names);
await expect(price).toEqual(names);

for()
//await expect(price).toBeVisible();
//await expect(price).toHaveCount(25);
//const pricecount = await price.allTextContents();

//const name= await page.locator('.shelf-item__title')

await page.waitForTimeout(5000);

//console.log('price', price);
//console.log('name', name);










})