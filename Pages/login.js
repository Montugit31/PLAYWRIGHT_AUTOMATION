// POM : class and locators for login page
const {expect,test}=require('@playwright/test');
class Loginpage{
    constructor(page){
        this.page = page;
        this.username = page.locator("#email1");
        this.password = page.locator("#password1");
        this.loginButton = page.getByRole("button",{name:"Sign in"});
        
    }
    async logintheSystem(user, pass)
    {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}
module.exports = Loginpage;