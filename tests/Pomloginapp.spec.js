// login page through pom
const{test,expect}=require("@playwright/test");
const Loginpage = require("../Pages/login");
const Homepage = require("../Pages/home");
const loginData = require("../loginCreds.json");
test.describe("Login with valid creds",()=>{
    for(const data of loginData.users)
    {
        test(`Login with creds of ${data.id}`,async({page})=>{
            await page.goto("https://freelance-learn-automation.vercel.app/login");
            const loginPage = new Loginpage(page);
            await loginPage.logintheSystem(data.username,data.password);
            const homePage = new Homepage(page);
            await  homePage.verifyHomepage();
        })
    }

})





