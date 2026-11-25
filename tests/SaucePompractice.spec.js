//main file for sauce login 
const {test,expect}=require("@playwright/test");
const LoginData  = require("../SauceDemo_data.json")
const loginPage =require("../Pages/sauceDemo_login");
const homepage = require("../Pages/sauceDemo_home");

test.use({viewport:{width:1280,height:720}});
test.describe("Login to demo website",()=>{
    for(const data of LoginData.users)
    {
        test(`login with users ${data.id}`,async({page})=>{
            await page.goto("https://www.saucedemo.com/");
            const logSauce = new loginPage(page);
            await logSauce.loginSauce(data.username,data.password);

            const homeSauce = new homepage(page);
            if(data.E2e == "true")
            {
                await homeSauce.homepageFlow();
            }
            



        })
        
    }
})