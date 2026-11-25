// handling autosuggestions in the search bar
const{test,expect} = require("@playwright/test");
test.use({viewport:{height:1080,width:1920}});

test("Handling autosuggestion ",async({page})=>{
 await page.goto("https://www.google.com/");
 await page.getByRole("combobox",{name:"Search"}).fill("Mango"); // filled text
 await page.waitForSelector('//li[@role="presentation"]'); // waiting for autosuggestions to load
 await page.keyboard.press("ArrowDown"); // pressing down arrow 
 await page.keyboard.press("ArrowDown");
 await page.keyboard.press("Enter"); // clicking enter 
})
test("Autosuggestion for specific option",async({page})=>{
    await page.goto("https://www.google.com/");
      await page.getByRole("combobox",{name:"Search"}).fill("Mango "); // filled text
        await page.waitForSelector('//li[@role="presentation"]'); // waiting for autosuggestions to load
        const textCapture = await page.$$('//li[@role="presentation"]');
        for(let i =0;i<textCapture.length;i++)
        {
            const text = await textCapture[i].textContent();
                if(text.includes("dresses"))
                {
                    await textCapture[i].click();
                    break;
                }
        }
        
})