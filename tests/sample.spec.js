const {test,expect}=require("@playwright/test")

test("first playwright test",async({page})=>{
    await page.goto("https://www.youtube.com/")
    var url = await page.url();
    var title = await page.title();
    console.log("url is "+url);
    expect(url).toBe("https://www.youtube.com/")
    expect(title).toBe("YouTube");
    console.log("title is "+title);

})
test("second test",async({page})=>{
   expect(5).toBe(5)
})
test("third test",async({page})=>{
    expect(true).toBeFalsy
 })
 test.skip("fourth test",async({page})=>{
    expect("Montu kumar").toContain("Montu")
 })
 test("fifth test",async({page})=>{
    expect("Montu kumar".includes("Montu")).toBeTruthy()
 })