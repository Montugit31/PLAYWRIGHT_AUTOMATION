// Practice for filling the form with radio button, check boxes , dropdowns mouse hover and button cllick

const {test,expect} = require("@playwright/test");
test.use({viewport:{height:900,width:1792}})
test("Form filling practice",async({page})=>{
    await page.goto("https://www.test-lab.ai/features/own-your-playwright-code");
    await page.locator("//a[@class='flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary text-primary underline underline-offset-4']").hover();
    await page.waitForTimeout(2000);
    await page.locator("//span[normalize-space()='Plain-English Test Creation']").click();
    await page.getByText("Sign Up").first().click(); // clicking on sign up button
    await page.waitForTimeout(20000);
    await page.getByPlaceholder("John Doe").fill("Testuser Name");
    await page.getByPlaceholder("you@example.com").fill("Testuser45@gmail.com");
    await page.getByPlaceholder("••••••••").fill("Testuser@45");
    await page.getByRole("button",{name:"Create account"}).click({force:true});
    await page.waitForTimeout(2000);
    // couldnt complete the flow as captcha is not allowing to click on create account button
})
test.only("Facebook Login",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.getByText("Create new account").click();
    await expect(page).toHaveURL(/login/); // checking login page
    await page.getByLabel("First name").fill("Macleoid");
    await page.getByLabel("Surname").last().fill("Sharma");
    await page.getByRole("combobox",{name:"Select day",exact:true}).click(); // clicking on day dropdown
    await page.getByRole("option", { name: "10", exact: true }).click(); // selecting day 10
    await page.getByRole("combobox",{name:"Select month",exact:true}).click(); // clicking on month dropdown
    await page.getByRole("option",{name:"March",exact:true}).click();// selecting month March
    await page.getByRole("combobox",{name:"Select year",exact:true}).click(); // clicking on month dropdown
    await page.getByRole("option",{name:"1995",exact:true}).click();// selecting month March
    await page.locator("div[id='_R_mad6p4jikacppb6amH2_'] div[class='xwoeoq x1s9qjmn x71vvrb x7gj0x1 x167l43f x11lwdb5 xfxe0gy x1szzd0g xh2argp x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xozqiw3 xcvrjo4 x1qughib x6ikm8r x10wlt62 xz9dl7a xsag5q8 xf7dkkf xv54qhq x1n2onr6 xh8yej3 x1ja2u2z xggcdpo xzxmhi2 x1bhcc0k x1poa18a']").click();// clicking on gender dropdown
    await page.getByRole("option",{name:"Male",exact:true}).click();// selecting gender Male
    await page.locator("#_R_6ad8p4jikacppb6amH1_").fill("test45@gmail.com",{delay:200});
    await page.getByText("Password",{exact:true}).first().fill("Testuser@79",{delay:200});
    await page.getByText("Submit",{exact:true}).click();
    //await page.getByRole("none",{name:"Submit",exact:true}).click();
    await page.waitForTimeout(10000);
    expect(page).toHaveURL(/confirmemail/);
    //await page.pause();



})