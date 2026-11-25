// Fileupload in webistes using playwright test framework
const {test,expect} = require("@playwright/test");
test.use({viewport:{height:1000,width:1700}}) // changing test screen size
test("Single file upload test",async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/upload");
   await page.locator("#file-upload").setInputFiles("/Users/tnluser/Desktop/Exam Schedule IV.pdf");
   await page.locator("#file-submit").click();
   await expect( page.getByRole("heading",{name:"File Uploaded!",exact:true})).toHaveText("File Uploaded!",{exact:true});
})
test("Click submit without uploading the file",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator("#file-submit").click();
    // var text = await page.locator("#upload-error").textContent();
    // console.log("error displaying is "+ text); // for debugging
    await expect( page.locator("#upload-error")).toHaveText("No file was chosen. Please choose a file to upload.");
    await page.locator("a[href='/upload']").click();
    // var uploadText = await page.locator("//h3").textContent();
    // console.log("Home page heading text is "+ uploadText);// for debugging 
    await expect(page.getByRole("heading",{name:"File Uploader",exact:true})).toHaveText("File Uploader",{exact:true});
})
test.only("Multiple file upload test",async({page})=>{
    await page.goto("https://playwrightlab.github.io/");
    await page.locator("#uploadBrowseLabel").setInputFiles(["/Users/tnluser/Downloads/minecraft letter to parents 2018 (1).pdf",
    "/Users/tnluser/Downloads/pele-and-father_003.jpg","/Users/tnluser/Downloads/sss.jpg"])
    //await page.pause();
    await expect(
        page.locator('[data-testid="file-list"]')
    ).toContainText("minecraft letter to parents 2018 (1).pdf"); // cheking uploaded file name 
    await expect(
        page.locator('[data-testid="file-list"]')).toContainText("pele-and-father_003.jpg");
    await expect(
        page.locator('[data-testid="file-list"]')).toContainText("sss.jpg")
    
    await page.mouse.wheel(0, 1400); // to check the upload area
    //await page.pause(); // to check the uploaded files in the upload area
})