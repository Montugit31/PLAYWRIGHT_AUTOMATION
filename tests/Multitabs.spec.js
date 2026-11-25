//handling multitab with playwright
const {test} = require("@playwright/test");
test.use({viewport:{height:1080,width:1908}});
test("Multitab handling",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    const[newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("//div[@class='social']//a[1]//*[name()='svg']").click()
    ])
    await newPage.getByRole("combobox",{name :"Search"}).fill("Playwright by Mukesh");
    await newPage.getByTitle("Search").click();
    await newPage.waitForTimeout(2000);
    await page.bringToFront();
    //first page operation 
    await page.locator("//a[@class='subLink']").click();
    //fillibg sign-up form 
    await page.locator("#name").fill("Montu");
    await page.locator("#email").fill("testcheck8@gmail.com");
    await page.locator("#password").fill("Montu@3434");
    await page.locator("//input[@id='6ace04e12df64da3abe0bf24']").check();
    await page.locator("//input[@id='6af5c2315c0b8e1aae78cd2e']").check();
    await page.locator("#gender1").check();
    await page.locator("#state").selectOption({label:"Jharkhand"});
    await page.locator("#hobbies").selectOption({label:"Swimming"});
    await page.getByRole("button",{name:"Sign Up"}).click();
    await page.waitForTimeout(2000);
    // Going to next tab again 
    await newPage.bringToFront();
    await newPage.locator("//span[contains(text(),'Automation Testing - Playwright With JavaScript Tu')]").click();
    await newPage.close();
    await page.waitForTimeout(2000);





})
