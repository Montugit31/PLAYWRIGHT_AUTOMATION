//practising autosuggestions
const{test,expect}=require("@playwright/test");
test.use({viewport:{height:1180,width:1990}})
test("Autosuggest practice using locator",async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.mouse.wheel(0,3500);
    await page.getByPlaceholder("Search for Products").fill("Smart");
    const sugg = page.getByRole("listbox",{name:"Search suggestions"});
    await sugg.first().waitFor({state:"visible",timeout:5000});
    const autosugg = page.locator('//li[@class="as-item" and @role="option"]')
    const countauto = await autosugg.count();
    //console.log(countauto);
    for(let i=0;i<countauto;i++)
    {
        const text = await autosugg.nth(i).textContent();
        if(text && text.includes("Speaker"))
        {
            await autosugg.nth(i).click();
            break;
        }
    }
    const SearcboxValue = await page.getByPlaceholder("Search for Products").inputValue();
    expect(SearcboxValue).toContain("Smart Speaker");

})