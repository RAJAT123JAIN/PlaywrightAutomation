const {test,expect}= require('@playwright/test');
test('First Login test', async ({page})=>
    {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator('#username').fill("rahulshettyacademy");
await page.locator('#password').fill("Learning@830$3mK2");
const dropdown = page.locator("select.form-control"); //Select the dropdown
await dropdown.selectOption("consult");  // Selecting value from the dropdown
await page.locator("span.checkmark").nth(1).click(); // Click on the radio button
await page.locator("#okayBtn").click();
// Assertion to chck whether radio button is selected or not
await expect (page.locator("span.checkmark").nth(1)).toBeChecked(); // Returns True if Checked else will Return False
//For Checkbox
await page.locator('#terms').check();
await expect (page.locator('#terms')).toBeChecked();

});