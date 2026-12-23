import{test,expect, Locator} from '@playwright/test';

test("Verify the actions checkboxes", async ({page})=> {

await page.goto("https://testautomationpractice.blogspot.com/");

 /*const checkbox : Locator = page.locator('#monday');

 await checkbox.check(); //to check the specific cehckbox

 expect(checkbox.isChecked());  

 console.log("it is checked");
*/

 //check all the checkboxes and assert all are checked 

 const days:string[]= ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const checkboxes: Locator[]= days.map(index => page.getByLabel(index)); 

expect(checkboxes.length).toBe(7);

//select all checkboxes and see each is checked with loop
/*for(const check of checkboxes){
await check.check();

expect(check.isChecked());
  
}
*/

//now to select or check only some elements not all
/*for(const checkbox of checkboxes.slice(-2)){

    expect(checkbox.uncheck());

    await expect (checkbox).not.toBeChecked();
}*/

//now test case when it checked uncheck it and whichevere unchecked checked it 
    for(const checkbox of checkboxes){

      if(await checkbox.isChecked()){
        expect(checkbox.uncheck());
        expect(checkbox).not.toBeChecked();
    }

    else{
        expect(checkbox.check());
        expect(checkbox).toBeChecked();
    }
}

})