import{test, expect, Locator} from '@playwright/test';

test("Verify to handle dropdowns", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //await page.locator('#country').selectOption(['India', 'USA', 'UK']);   //visible text and selecting directly by value
    //await page.locator('#country').selectOption({value: 'India'});   //selecting using value attribute and should have value attribute in ispectlect
    //await page.locator('#country').selectOption({label: 'USA'});   //selecting using label attribute and should have label attribute in ispectlect
    //await page.locator('#country').selectOption({index: 3});   //selecting using index attribute and should have index attribute in ispectlect


    //to check the number of options in the dropdownand assert it 
    const dropdown:Locator=page.locator('#country>option');

    //await expect(dropdown).toHaveCount(4);

    // check an option from the dropdown

    const options : string[] = (await dropdown.allTextContents()).map(text=>text.trim());
        console.log(options);                   
    

    expect(options).toContain('Brazil');

    //await page.waitForTimeout(50000);


})