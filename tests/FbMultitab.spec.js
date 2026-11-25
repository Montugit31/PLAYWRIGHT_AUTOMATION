//practicing multitab with fb website.
const{test,expect}=require("@playwright/test");
test.use({viewport:{height:1080,width:1908}});
test("Multitab handling with fb",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.facebook.com/");
    const [newTab] = await Promise.all
    ([
        context.waitForEvent("page"),
        page.getByRole("link",{name:"Meta Store"}).click()

    ])
    await newTab.getByRole("link",{name:"Shop"}).first().click();
    await expect(newTab.locator("//span[contains(text(),'Wayfarer (Gen 2)')]")).toBeVisible();
    await page.bringToFront();
    await page.getByRole("link",{name:"Help"}).click();
    await newTab.close();
    await page.close();
})
