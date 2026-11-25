// Handling single and multiple dropdowns selections
const{test,expect} = require("@playwright/test")

test("single dropdown selection",async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/signup");
    await page.locator("#name").fill("Test user");
    await page.locator("#email").fill("Testuser34!@gmail.com");
    await page.locator("#password").fill("Test@3423");
    const Checkbox = await page.locator('input[id="6ac697212df64da3abe08fc3"]').isChecked();
    console.log("Is the checkbox checked :"+ Checkbox);
    if(Checkbox == false)
    {
        await page.locator('input[id="6ac697212df64da3abe08fc3"]').check();
    }
     expect(page.locator('input[id="6ac697212df64da3abe08fc3"]')).toBeChecked();
    await page.locator('input[id="6ac7815c2df64da3abe093af"]').check();
    await page.locator('input[id="6ac780472df64da3abe0935b"]').check();
    await expect(page.locator('input[id="6ac780472df64da3abe0935b"]')).toBeChecked();
    await page.locator("#gender1").check();
    await page.locator("#gender2").check();
    //await page.locator("#name").fill("Test user");
    await page.locator("#state").selectOption({label:"Jharkhand"});
    await page.waitForTimeout(2000);
    const statesName = await page.locator("#state").textContent();
    expect(statesName.includes("Jharkhand")).toBeTruthy();
   // console.log("States names are :"+ statesName)
    if(statesName.includes("Chandigarh"))
    {
        await page.locator("#state").selectOption({label:"Chandigarh"});
    }
    
    let state = await page.$("#state");
    let allElements = await state.$$("option")
    let flag = false;
    for(let i =0; i<allElements.length;i++)
    {
        let stateOne = allElements[i];
        //console.log("State name is :"+ stateOne); // returns the whole object of the element, not the value
        let value = await stateOne.textContent(); // returns the value of the element
        console.log("Only State name is :"+ value);
        if(value == "Kerala")
        {
            flag = true;
           // break;
        }
        
    }
    console.log("Is kerala there on the list:"+ flag)
     expect(flag).toBeTruthy();
     await page.locator("#hobbies").selectOption({label:"Reading",label:"Singing"}); // for muliti select option from dropdown
     await page.waitForTimeout(2000);

    
})