const {test, expect} = require('@playwright/test');

test('@web E2E flow', async({ page }) => 
{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(".text-reset").click();                              // by class name ".text-reset"

    const userName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const userEmail = page.locator("#userEmail");
    const userMobile = page.locator("#userMobile");
    const occupation = page.getByRole('combobox');
    const gender = page.getByRole("[type = 'radio']");
    const userPassword = page.locator("#userPassword");                     // by id "#userPassword"
    const confirmPassword = page.locator("#confirmPassword");
    const checkbox = page.locator("[type='checkbox']");
    const register = page.locator("#login");

    await userName.fill("Prvn88");
    await lastName.fill("Cha88");
    await userEmail.fill("Prvncha88@gmail.com");
    await userMobile.fill("9988998877");
    await occupation.selectOption("Engineer");
    await gender.first();
    await userPassword.fill("Prvncha@123");
    await confirmPassword.fill("Prvncha@123");
    await checkbox.click();
    await page.waitForTimeout(2000);
    await register.click();

    registerMessage = "Account Created Successfully";

    // Wait until the element contains the expected text
    const regMsg = await expect(page.locator('h1').nth(2).waitFor()).textconent();

    if (regMsg == registerMessage)
        console.log("Register Message Matched");
    else
        console.log("Register Message did not Matched")

    const loginBtnAfterRegister = getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(2000);
    await loginBtnAfterRegister.click();
    await page.waitForTimeout(2000);

});
