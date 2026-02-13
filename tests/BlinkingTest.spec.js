const {test,expect}= require('@playwright/test');
test('First Login test', async ({page})=>
    {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const doc_link = page.locator("[href*='documents-request']");
await expect(doc_link).toHaveAttribute("class","blinkingText");
});