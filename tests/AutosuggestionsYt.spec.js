// practicing auto suggestions on YT
const{test,expect} = require("@playwright/test");
test.use({viewport:{height:1080,width:1920}})

test("play music on yt",async({page})=>{
    await page.goto("https://www.youtube.com/");
    await page.locator('//a[@title="Music"]').click(); // click on music icon
    await page.getByRole("heading",{name:"Bollywood Hitlist"}).click(); // playing music for fun 
    await page.getByPlaceholder("Search").fill("Mango ");
    
    await page.getByPlaceholder("Search").press("End");
    await page.getByPlaceholder("Search").press("Space");


const suggestions = page.locator("//div[@role='presentation']");
await suggestions.first().waitFor({ state: "visible", timeout: 10000 });
     // waiting for suggestions to load
    const suggest = page.locator("//div[@role='presentation']"); // giving instrution to playwright to store  
    const count = await suggest.count();
    for(let i=0;i<count;i++)
    {
       const ytText = await suggest.nth(i).textContent();
        if(ytText && ytText.includes("drawing"))
        {
            await suggest.nth(i).click();
            break;
        }
    }
    const handligCase = await page.getByPlaceholder("Search").inputValue();
    await expect(handligCase.toLowerCase()).toContain("mango drawing")
})