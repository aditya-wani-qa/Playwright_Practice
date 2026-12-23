import {test,expect,Locator} from '@playwright/test'

test("Verify the hidden dropdowns", async({page}) => {

page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

 const UserName = await page.locator('input[name="username"]').fill('Admin')
 const PassWord = await page.locator('input[type="password"]').fill('admin123')

 const Login = await page.locator('button[type="submit"]').click()

 // open the PIM option it has no locatotrs 

 await page.getByText('PIM').click()

 //open the dropdown 

 





})