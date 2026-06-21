const {test, expect} = require('@playwright/test');

test('First Assignment',async ({browser}) =>
{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator(".text-reset").click();

    const registerTitle =  page.locator(".login-title");

    console.log(await registerTitle.textContent());
    await expect(registerTitle).toContainText("Register");

    // Register user

    // await page.waitForLoadState('networkidle');   // This can be or can not be worked., so use below one.
    // await page.locator(".card_body b").waitFor();
    // await page.locator(".card_body b").first().waitFor();

    const userName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const userEmail = page.locator("#userEmail");
    const userMobile = page.locator("#userMobile");
    // const occupation = page.locator("//select[@class='custom-select ng-pristine ng-valid ng-touched']");
    const occupation = page.getByRole('combobox');
    const gender = page.locator("[type='radio']");
    const userPassword = page.locator("#userPassword");
    const confirmPassword = page.locator("#confirmPassword");
    const checkBox = page.locator("input[type='checkbox']");
    const regLogin = page.locator("#login");

    await userName.fill("Psc");
    await lastName.fill("Chk");
    await userEmail.fill("Pc22@gmail.com");
    await userMobile.fill("8888888888");
    await occupation.selectOption("3: Engineer");
    await gender.last().click();
    await userPassword.fill("Pctest@123");
    await confirmPassword.fill("Pctest@123");
    await checkBox.click();
    await regLogin.click();
    await page.pause();

});

test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").type("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();                 // This will wait till full network content load.
   //ensures that all network requests have completed, allowing the page to be fully loaded and ready for interaction.
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
})