import{test, expect, Locator} from '@playwright/test';

test("Verify to handle sorted dropdowns", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdownoption: Locator  = page.locator('#animals>option');

    const dropdownTexts:string[]  = (await dropdownoption.allTextContents()).map(text=>text.trim());

    const original:string[] = [...dropdownTexts]; //three dor operator is used to create a shallow copy of the dropdownTexts array. This is done to preserve the original order of the elements in the array before sorting it. By creating a copy, we can compare the original order with the sorted order later in the test without modifying the original array.
    const sorted:string[] = [...dropdownTexts].sort()

    expect(original).toEqual(sorted);

    console.log('passed');


})