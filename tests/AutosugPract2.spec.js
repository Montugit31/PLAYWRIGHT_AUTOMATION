const{test,expect} = require("@playwright/test");
test.use({viewport:{height:1080,width:1908}});
test("Autosuggestion practice2",async({page})=>{
    await page.goto("https://bakkappan.github.io/Testers-Talk-Practice-Site/index.html")
    await page.getByPlaceholder("Username").fill("TestersTalk"); //entering username
    await page.getByPlaceholder("Password").fill("TestersTalk"); //enetring password
    await page.getByRole('button', { name: 'Login' }).click(); // login 
    const textCheck = await page.locator("#welcomeMsg").textContent();
    await expect(textCheck).toContain("Welcome to Testers Talk!"); // to check user is loggedin
    await page.mouse.wheel(0,2000);
    await page.locator("#searchBox").fill("Test");
    const autoSugList = page.locator("#suggestions");
    await autoSugList.first().waitFor({state:"visible",timeout:3000});
    const listValues = page.locator('#suggestions li'); // common locator for suggestions
    const countCh = await listValues.count(); // counting the autosuggestions
    for(let i=0;i<countCh;i++)
    {
        const textValue = await listValues.nth(i).textContent();
        if(textValue && textValue.includes("Postman"))
        {
            await listValues.nth(i).click()
            break;
        }
    }
    const searchBoxValue = await page.locator("#searchBox").inputValue();
    await expect(searchBoxValue).toContain("Postman by Testers Talk")

})