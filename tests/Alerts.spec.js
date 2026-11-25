// handling alerts in js 
const {test,expect}= require("@playwright/test");
test.use({viewport:{height:1080,width:1908}});
test("Alerts check",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog",async(alert)=>{
        expect(alert.type()).toContain("alert");
         expect(alert.message()).toContain("I am a JS Alert");
        alert.accept();
    })
    await page.locator('button[onclick="jsAlert()"]').click();
    await page.waitForTimeout(2000);
})
//accepting confirm box 
test("Confirm check",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog",async(confirm)=>{
        expect(confirm.type()).toContain("confirm");
        expect(confirm.message()).toContain("I am a JS Confirm");
        confirm.accept();
        await expect(page.locator("#result")).toHaveText("You clicked: Ok");
    })
    await page.locator('button[onclick="jsConfirm()"]').click();
    await page.waitForTimeout(2000);
})
//dismissing confirm box 
test("Confirm check dismiss",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog",async(confirm)=>{
        expect(confirm.type()).toContain("confirm");
        expect(confirm.message()).toContain("I am a JS Confirm");
        confirm.dismiss();
        await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
    })
    await page.locator('button[onclick="jsConfirm()"]').click();
    await page.waitForTimeout(2000);
})
//prompt box handling with acceptance
test("Promt check",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog",async(prompt)=>{
        expect(prompt.type()).toContain("prompt");
        expect(prompt.message()).toContain("I am a JS prompt");
        prompt.accept("Checking prompt box");
        await expect(page.locator("#result")).toHaveText("You entered: Checking prompt box");
    })
    await page.locator('button[onclick="jsPrompt()"]').click();
    await page.waitForTimeout(2000);

})
//prompt box handling with dismissal
test("Promt check dismiss ",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog",async(prompt)=>{
        expect(prompt.type()).toContain("prompt");
        expect(prompt.message()).toContain("I am a JS prompt");
        prompt.dismiss();
        await expect(page.locator("#result")).toHaveText("You entered: null");
    })
    await page.locator('button[onclick="jsPrompt()"]').click();
    await page.waitForTimeout(2000);

})
