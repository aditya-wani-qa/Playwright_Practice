import{test,expect,Locator} from '@playwright/test';

test("To verify all the steps in assignment1", async({page}) => {

await page.goto("https://bstackdemo.com/");

//await page.locator('select').click();
const orderby = await page.locator('select')

//await orderby.click();

await orderby.selectOption( "Lowest to highest");   //selecting by value attribute
//await expect(page.locator('#Order by')).toBeVisible();
//await expect(page.locator('#Order by')).toBeEnabled();
const productcount = await page.locator('.shelf-item__title').count();
const pricecount = await page.locator('.shelf-item__price').count();
console.log('productcount', productcount);
console.log('pricecount', pricecount);

 expect(productcount).toEqual(pricecount);

const productNames = await page.locator('.shelf-item__title').allTextContents();
const productPrices = await page.locator('.shelf-item__price').allTextContents();

for (let i = 0; i < productNames.length; i++) {
    console.log(productNames[i], ':', productPrices[i]);
}
})


// identify and primt the lowest price product 

