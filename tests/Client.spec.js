const {test,expect}= require('@playwright/test');
test('First Login test', async ({page})=>
    {
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("tom1@yopmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("#login").click();
//await page.waitForLoadState("networkidle"); //wait until all network calls are successfully made
await page.locator(".card-body").first().waitFor();
console.log(await page.locator(".card-body b").allTextContents()); // return the title of all 
});