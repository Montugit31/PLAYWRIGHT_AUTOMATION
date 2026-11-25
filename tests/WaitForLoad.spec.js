//handling network calls delay using waitForLoadState in Playwright 
const{test,expect}= require("@playwright/test");
test("Handling dynamic network calls", async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByText("New user? Signup").click();
    await page.waitForLoadState("networkidle"); //waiting for the network calls to load and wait for 500ms
    
    const count = await page.locator("//input[@type='checkbox']").count();
    expect(count).toBe(5); // checking the number of checkboxes on the page
})