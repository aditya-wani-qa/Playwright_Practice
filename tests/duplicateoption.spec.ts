import{test,expect,Locator} from '@playwright/test'

test("Verify to handle duplicate options in dropdowns", async({page}) => {

await page.goto("https://testautomationpractice.blogspot.com/");

const duplicateoption : Locator = page.locator('#colors>option');

const optionTexts: string[] = (await duplicateoption.allTextContents()).map(text=>text.trim());

const myset = new Set<string>();   //no duplicate values in the set and it will remove the duplicate values from the array

const duplicates :string[] = [];   //empty array to store the duplicate values

for(const text of optionTexts){
if(myset.has(text))
{
    duplicates.push(text);   //if the value is already present in the set then push it to the duplicates array
}
else {

myset.add(text);
}
}
console.log("Duplicate options in the dropdown are:",  duplicates);
console.log(myset)

})