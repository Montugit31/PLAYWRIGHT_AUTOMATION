// practicising the keyboard events in Playwright 

const {test,expect} = require("@playwright/test");

test("Keyboard events check",async({page})=>{
    await page.goto("https://www.youtube.com/");
    await page.getByPlaceholder("Search").fill("Playwright"); // writing in search bar
    await page.keyboard.press("Enter"); // pressing enter
    await page.keyboard.press("Meta+a"); // select all text in search bar
    await page.keyboard.press("Backspace") // deleting all text in search bar
    //practicing selecting the word from left and then deleting it 
    await page.getByPlaceholder("Search").fill("Playwright tutorials");
    await page.keyboard.press("ArrowLeft"); // moving cursor to left 
    await page.keyboard.down("Shift"); // pressing shift key
    for(let i=0; i<"tutorials".length; i++)
    {
        await page.keyboard.press("ArrowLeft"); // selecting the word tutorials
    }
    await page.keyboard.press("Delete"); // deleting the selected word tutorials
})

test.only("Using cut copy paste keyboard events",async({page})=>{
    await page.goto("https://www.google.com/")
      await page.locator("#ti6dpd").fill("How to make kathal curry",{delay:200});
    await page.keyboard.press("Enter"); //searching content 
    //await googleSearch.focus(); // focusing on search bar
    await page.keyboard.press("Meta+a"); // selecting all text in search bar
    await page.keyboard.press("Meta+x"); // cutting all text in search bar
    await page.goto("https://www.youtube.com/"); //navigating to youtube
    await page.getByPlaceholder("Search").click(); // clicking on search bar
    await page.keyboard.press("Meta+v"); // pasting the cut text in youtube search bar
    //await expect(ytSearch).toHaveValue("How to make kathal curry");
    await page.keyboard.press("Enter");
    
})