//Practicing POM , login page 
const {expect,test}= require('@playwright/test');
class SauceDemoLogin{
    constructor(page){
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.submit = page.locator("#login-button");
        this.message = page.locator("h3[role='alert']");
    }
    async loginSauce(user , pass)
    {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.submit.click();
        
        if(user == "locked_out_user")
        {
            await expect(this.message).toHaveText("Epic sadface: Sorry, this user has been locked out.")
            expect(this.page).toHaveURL("https://www.saucedemo.com/");
        }
        else{
            expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html");
            
        }
        

    } 
}
module.exports = SauceDemoLogin;