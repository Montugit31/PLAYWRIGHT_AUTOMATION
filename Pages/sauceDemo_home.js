//home page of sauce demo website
const{test,expect} = require('@playwright/test');
class sauceHome{
    constructor(page)
    {
        this.page= page;
        this.homeText = this.page.locator("//div[@class='inventory_item_name ']").first();
        this.addTocartButton= this.page.getByRole("button",{name:"Add to cart"}).first();
        this.cartLogo = this.page.getByRole("button",{name:"Cart"}).first();
        this.checkoutButton = this.page.getByRole("button",{name:"Checkout"});
        this.formfirstName = this.page.getByPlaceholder("First Name");
        this.formlastName = this.page.getByPlaceholder("Last Name");
        this.formpostalCode = this.page.getByPlaceholder("Zip/Postal Code");
        this.continueButton = this.page.locator("#continue");
        this.paymentInfo = this.page.locator("//div[@class='summary_info_label']").first();
        this.finishButton = this.page.getByRole("button",{name:"Finish"});
        this.finalMessage = this.page.locator("//h2[@class='complete-header']");
    }
            async homepageFlow()
    {
        await expect(this.homeText).toBeVisible();
        await this.addTocartButton.click();
        await this.cartLogo.click();
        await this.checkoutButton.click();
        await this.formfirstName.fill("TestK");
        await this.formlastName.fill("User");
        await this.formpostalCode.fill("12345");
        await this.continueButton.click();
        await expect(this.paymentInfo).toBeVisible();
        await this.finishButton.click();
        await expect(this.finalMessage).toHaveText("Thank you for your order!");
    }
}
module.exports = sauceHome;