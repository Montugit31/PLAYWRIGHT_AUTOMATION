// practice for topics * how to use test , expect 
//* how to use test.goto() , test.locator() , test.fill() , test.click() , test.waitForTimeout()
//use of test.getByAltText() ,changing screensize , use xpath to locate texts , click buttons , taking screenshots 

const{test , expect} = require("@playwright/test")
test.use({viewport:{height:1000,width:1700}}) // changing test screen size 

test("Practice concepts",async({page})=>{
    await page.goto("https://www.google.com/") // opening google search engine
    await page.locator("//textarea[@id='ti6dpd']").fill("playwright",{delay:300}) // filling search box with playwright
    await page.waitForTimeout(2000) // waiting for 2 seconds
    console.log("Page height" + await page.viewportSize().height) // printing page height;
    console.log("Page width" + await page.viewportSize().width) // printing page width;
    await page.locator("//textarea[@id='ti6dpd']").press("Enter"); // pressing enter key to search
    await page.waitForTimeout(2000); // its working but google sending to captcha
})

test.only("Opening playwright official website",async({page})=>{
    await page.goto("https://playwright.dev/") // opening playwright official website
    await page.waitForTimeout(3000); // waiting for 3 seconds
    // capturing text 
    const text = await page.locator("//h1[contains(text(),'enables reliable web automation for testing, scrip')]").textContent();
    console.log("Text is "+ text); // printing captured text

    expect(text.includes("Playwright enables reliable")).toBeTruthy(); // verifying captured text 
    await page.locator("//a[normalize-space()='Get started']").click();
    await page.waitForTimeout(2000); // waiting for 2 seconds
    const headText = await page.locator("//h1[normalize-space()='Installation']").textContent();
    console.log("Header text is "+ headText); // printing captured header text
    expect(headText.includes("Installation")).toBeTruthy(); // verifying captured header text
})