const {test, expect} = require('@playwright/test');

test('@More Validations', async ({page}) =>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();
    // await page.reload();

    await expect (page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    await page.locator('#show-textbox').click();
    await expect(page.locator('#displayed-text')).toBeVisible();

    // page.on('dialog', dialog => dialog.dismiss());    // to handle alert pop up - it will accept the alert pop up by clicking on ok button.
    page.on('dialog', dialog => dialog.dismiss());    // to handle alert pop up - it will dismiss the alert pop up by clicking on cancel button.
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();

    const framePage =  page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textcheck = await framePage.locator(".text h2").textContent();
    console.log(textcheck);
    console.log(textcheck.split(" ")[1]);

}

)