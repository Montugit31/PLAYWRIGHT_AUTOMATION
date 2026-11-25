// writing a test for login functionality using Playwright test framework
const {test,expect}=require("@playwright/test")
test.use({viewport:{height:900,width:1792}})

test("login website test",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  //to check website page is loaded or not.

    console.log("page viewport height is"+ await page.viewportSize().height);
    console.log("page viewport width is"+ await page.viewportSize().width);
    await page.locator("input[placeholder='Username']").fill("Admin",{delay:200}); // fill username
    await page.locator("input[placeholder='Password']").fill("admin123",{delay:200}); // fill password
    await page.locator("button[type='submit']").click(); // click on login button
   // await page.waitForTimeout(2000); // wait for 2 seconds to check login is successful or not
   await expect(page).toHaveURL(/dashboard/); // check url have dashboard to verify successful login

   // now we have to logout
   await page.getByAltText("profile picture").first().click(); // click on profile picture
   await page.getByText("Logout").click(); // click on logout button
   await page.waitForTimeout(2000); 
   await expect(page).toHaveURL(/login/); // check url have login to verify successful logout

})