const {test,expect}= require('@playwright/test');
test('First Playwright test', async ({page})=>
    {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await page.locator('#username').fill("rahulshettyacademy");
await page.locator('#password').fill("Learning@830$3mK2");
await page.locator('#signInBtn').click();
//console.log(await page.locator("[style*='block']").textContent());  // to capture the error text message
//await expect(page.locator("[style*='block']")).toContainText("Incorrect");
// console.log(await page.locator(".card-body a").first().textContent());
// console.log(await page.locator(".card-body a").nth(1).textContent());
// console.log(await page.locator(".card-body a").last().textContent());
await page.locator(".card-body").first().waitFor();
console.log(await page.locator(".card-body a").allTextContents());
});