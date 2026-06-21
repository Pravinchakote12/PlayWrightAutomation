const {test, expect} = require('@playwright/test');

test('First Playwright test', ()=>
{
// Playwright code
//step1 - open browser
// await
//step2 - enter u/p 2 sec
// await
//step3 - click

// code will not executed sequencially in javascript [Asyncronous]
// for that after every step, we nee to add "await"

// await and async should be together.

// for annonymous function, we can mention "()=>" in latest version of javascript

});

test('Page Playwright test',async ({page})=>
{
     // if we provide page in fucntion, then

    //const context = await browser.newContext();
    // const page = await context.newPage(); 

    // these 2 line of code will automatically consider in background
    // just below one line of code we can directly use

    await page.goto("https://google.com");
    // Get Title assertion
    console.log(await page.title)
    await expect(page).toHaveTitle("Google");

    //
});

test('Browser Context Playwright test',async ({browser})=>
{
    //chrome - plugins/ cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const PassWord = page.locator("[name='password']");
    const loginBtn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a")
    const documentLink = page.locator("[href*='documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill("rahulshetty1");
    await PassWord.fill("learning");
    await loginBtn.click();

    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await userName.fill("");
    await userName.fill("rahulshettyacademy");

    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();


    const drpdown = page.locator("select.form-control");
    await drpdown.selectOption("consult");

    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    await expect(documentLink).toHaveAttribute("class","blinkingText");


    // {browser} - This is called global fixture/global variables [Playwright fixture].
    // if not'{}' then, it is assumed as normal bowser string value.

    // --- CSS locator mostly use in playwright, xpath is also used.

    // Mainly 3 types :

    // By id        :    tagname#ID        [or #id]     -   input#id
    // By classname :    tagname.classname [.classname] -   input.form-control
    // By attribute :    [attribute='value']            -   [name='username']

    await loginBtn.click();

    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    console.log(await cardTitle.nth(2).textContent());
    console.log(await cardTitle.last().textContent());

    const CardAllTitles = await cardTitle.allTextContents();
    // allTextContents() will shows error, it will only work with testContent() method.
    console.log(CardAllTitles);
});

test('Child window handle',async ({browser}) =>
{
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

   const documentLink =  page.locator(".blinkingText")

   const [newPage] = await Promise.all([

    context.waitForEvent('page'),               //listen for any new page pending,rejected,fulfilled
    await documentLink.click(),
   ])

   const text = await newPage.locator(".red").textContent();
   console.log(text);
   const arrayText = text.split("@")
   const domain = arrayText[1].split(" ")[0]
   console.log(domain);
   
   await page.locator("#username").fill(domain);
   await page.pause();
   console.log(await page.locator("#username").inputValue());
   
})