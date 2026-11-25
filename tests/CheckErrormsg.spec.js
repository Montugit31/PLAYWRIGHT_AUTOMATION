const{test,expect} = require("@playwright/test");

test("check eror msg with wrong username",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForTimeout(2000);
await page.locator("input[placeholder='Username']").fill("AdminK",{delay:200}); // fill username
await page.locator("input[placeholder='Password']").fill("admin123",{delay:200}); // fill password
await page.waitForTimeout(2000);
await page.locator("button[type='submit']").click();
await expect(page).toHaveURL(/login/); // check url to verfy it has not logged in
await expect(page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")).toBeVisible();
await page.waitForTimeout(2000);
})

test.only("check eror msg with wrong password",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("input[placeholder='Username']").fill("Admin",{delay:200}); // fill username
    await page.locator("input[placeholder='Password']").fill("admin1234",{delay:200}); // fill password
    await page.waitForTimeout(2000);
    await page.locator("button[type='submit']").click();
    const errorMsg = await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent();
    console.log("error msg is "+ errorMsg);
   expect(errorMsg.includes("Invalid")).toBeTruthy();
   expect(errorMsg === "Invalid credentials").toBeTruthy();
})
test("check eror msg with wrong password and wrong username",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("input[placeholder='Username']").fill("AdminI",{delay:200}); // fill username
    await page.locator("input[placeholder='Password']").fill("admin1238",{delay:200}); // fill password
    await page.waitForTimeout(2000);
    await page.locator("button[type='submit']").click();
    const Errmsg = await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent();
    console.log("Error msg is "+ Errmsg);
     expect(Errmsg.includes("credentials")).toBeTruthy();
     expect(Errmsg === "Invalid credentials").toBeTruthy();
})