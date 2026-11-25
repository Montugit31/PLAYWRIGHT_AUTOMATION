const {test,expect} = require("@playwright/test");
test("Mouse hover check",async({page})=>{
    await page.goto("https://www.regenesys.net/");
    await page.getByLabel("Study at Regenesys").hover();
    await page.waitForTimeout(2000);
    await page.locator("//a[@class='NavBar_submenuItem__NG0fl'][normalize-space()='MBA - Master of Business Administration']").click();
    var text = await page.locator("//h1[normalize-space()='MBA - Master of Business Administration']").textContent();
    expect(text.includes("MBA - Master of Business Administration")).toBeTruthy();
})
test.only("Mouse hover check 2",async({page})=>{
    await page.goto("https://www.tricentis.com/software-testing-tool-trial-demo?utm_source=selectorshub&utm_medium=affiliate&pap_aid=selectorshub")
    await page.locator("//div[@class='HeaderMegaMenu_title__dIdQ7']//p[contains(text(),'Services & Support')]").hover();
    await page.waitForTimeout(2000);
    await page.locator("//a[normalize-space()='Academy training']").click();
    var Sealights = await page.getByRole("heading",{name:"SeaLights",exact:true});
    //console.log("Sealights text is "+ Sealights);
    expect(Sealights).toBeVisible();
})