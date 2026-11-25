//handling iframes and frames with playwright
const {test,expect} = require("@playwright/test");
test.use({viewport:{height:1080,width:1908}});
test("Iframe handling",async({page})=>{
    await page.goto("https://docs.oracle.com/javase/8/docs/api/");
    const secondFrame=page.frameLocator('//frame[@name="packageFrame"]');
    await secondFrame.getByText("AbstractDocument.AttributeContext").click();
    const mainFrame =  page.frameLocator('//frame[@name="classFrame"]');
    await expect(mainFrame.locator('//h2[@title="Interface AbstractDocument.AttributeContext"]')).toHaveText("Interface AbstractDocument.AttributeContext");
    await mainFrame.locator('//*[@id="i4"]/td[1]/code/a').click();
    await expect(mainFrame.getByRole("heading", { name: 'Nested Class Summary' })).toHaveText("Nested Class Summary");
    await page.pause();
})