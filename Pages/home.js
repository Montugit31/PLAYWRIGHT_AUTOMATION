//home page with POM 
const{test,expect}=require("@playwright/test");
class Homepage{
    constructor(page){
        this.page =page;
        this.headtext = page.getByRole('heading', { name: 'Selenium For Web Automation' })
        this.addtocartButton = page.getByRole("button",{name:'Add to Cart'}).first();
        this.cartButton =page.getByRole("button",{name:"Cart 1"});
        this.course = page.locator("//h2[@class='name']");
        this.enrollButton = page.getByRole("button",{name:"Enroll Now"});
        this.cartAddress = page.locator("//textarea[@name='address']");
        this.cartPhone = page.locator('//input[@name="phone"]');
        this.cartOkButton = page.locator("//button[@class='action-btn']");
        this.orderId = page.locator("//h4[@class='uniqueId']");
        this.orderPopCancelButton = page.locator('//button[@class="action-btn white-action-btn"]');

    }
    async verifyHomepage()
    {
        const headtext = await this.headtext.textContent();
        //await expect(this.headtext).toContainText("Selenium For Web Automation");
        if(headtext?.trim()=== "Selenium For Web Automation")
        {
            await this.addtocartButton.click();
            console.log("Course added to cart successfully");
        }
        await this.page.waitForLoadState("load");
        await this.cartButton.click();
       // await expect(this.course).toContainText("Selenium For Web Automation");
        await this.enrollButton.click();
        await this.cartAddress.fill("123 Main St, Anytown, USA");
        await this.cartPhone.fill("9901900121");
        await this.cartOkButton.click();
        await expect(this.orderId).toBeVisible();
        const orderText = this.orderId;
        await expect(orderText).toContainText("Your order id is ");
        ;

        await this.orderPopCancelButton.click();
        
    }
}
module.exports = Homepage;