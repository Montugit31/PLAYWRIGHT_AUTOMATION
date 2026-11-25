//Data driven testing in playwright , reading data from json file and using it in test cases
const {test,expect} = require("@playwright/test");
const tesData = JSON.parse(JSON.stringify(require("../Testdata.json")));
test("Login with single data set",async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.locator("#email1").fill(tesData.users[0].username);
    await page.locator("#password2").fill(tesData.users[0].password);
    await page.getByRole("button",{name:"Sign in"}).click();
    //await page.pause();

})
test.describe("Data driven testing with multiple data sets",()=>
{
    for(const data of tesData.users)
    {
        test.describe(`Login test with ${data.id}`,()=>{

            test("Same test with multiple data sets",async({page})=>
            {
                await page.goto("https://freelance-learn-automation.vercel.app/login");
                    await page.locator("#email1").fill(data.username);
                         await page.locator("#password1").fill(data.password);
                            await page.getByRole("button",{name:"Sign in"}).click();
                            await page.waitForLoadState("load");
                         //await page.pause();

            })


        })
    }

})
