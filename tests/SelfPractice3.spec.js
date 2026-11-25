const {test,expect} = require("@playwright/test");
test.use({viewport:{height:1000,width:1700}})
test("Empty field form check",async({page})=>{
    await page.goto("https://playwrightlab.github.io/");
    await page.getByText("Register").click();
    await expect(page.locator("span[data-testid='error-fullname']")).toHaveText("Name is required");
    await expect(page.locator('[data-testid="error-email"]')).toHaveText("Valid email is required");
    await expect(page.locator('[data-testid="error-password"]')).toHaveText("Password must be at least 8 characters");
    const termsBox = await page.locator("#terms").isChecked();
    if(termsBox === false)
    {
        await expect(page.locator('[data-testid="error-terms"]')).toHaveText("You must accept the terms");
    }
    //await page.pause();
}
)
test("Form filling test",async({page})=>{
    await page.goto("https://playwrightlab.github.io/");
    await page.locator("#fullName").fill("Automation Tester");
    await page.locator("#email").fill("AutomationTest56@gmail.com");
    await page.getByPlaceholder("Min 8 characters").fill("TestPass@123");
    await page.getByTestId("toggle-password").click();;
    await page.locator("#phone").fill("+919878665666");
    await page.locator('[data-testid="input-dob"]').fill("1998-03-10");
    await page.locator("#country").selectOption({label:"India"});
    await page.locator("#radioMale").check();
    await page.locator("#labelPython").check();
    await page.locator("#labelJava").check();
    await page.locator("#labelJs").check();
    await page.locator("#labelPython").uncheck();
    await expect(page.locator("#labelPython")).not.toBeChecked();
    await page.locator("#bio").fill("I am a automation tester and this form is filled vy Playwright");
    await page.locator("#terms").check();
    await page.locator('[data-testid="btn-register"]').click();
    await expect(page.locator("#formSuccess")).toHaveText(" Registration successful! Welcome aboard.")
    //await page.pause();
})