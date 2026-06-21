const {test, expect, request} = require('@playwright/test');

const loginPayLoad = {userEmail: "Prvncha88@gmail.com", userPassword: "Prvncha@123"}
const orderPayLoad = {orders: [{country: "India", productOrderedId: "6960ea76c941646b7a8b3dd5"}]}
let token;
let orderId;


test.beforeAll( async()=>
{
    // Login API
    const apiContext= await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayLoad
        })  // 200, 201, 202
    
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    // Order API

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data : orderPayLoad,
            headers : {
                'Authorization' : token,
                'Content-Type' : 'application/json'
            },
        })
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];

});

test.beforeEach( ()=>
{

});

test('@End to end flow test', async({page}) => {

    // js file - Login js, DashbardLogin
    page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);

    const email = "Prvncha88@gmail.com";
    // await page.goto("https://rahulshettyacademy.com/client");
    // await page.locator("#userEmail").fill(email);
    // await page.locator("#userPassword").fill('Prvncha@123');
    // await page.locator('#login').click();
// await page.waitForLoadState('networkidle');

await page.goto("https://rahulshettyacademy.com/client")
    // const productname = "iphone 13 pro";
    // const products = page.locator(".card-body");
    
    // await page.locator(".card-body b").first().waitFor();
    // const titles =await page.locator(".card-body b").allTextContents();
    // console.log(titles)

    // const count = await products.count();
    // // console.log(count);

    // for (let i=0; i<count; ++i) {

    //     if (await products.nth(i).locator("b").textContent() == productname){
    //         await products.nth(i).locator("text=  Add To Cart").click();

    //     break;
    //     }
    // }

    // await page.locator("[routerlink='/dashboard/cart']").click();
    // // await page.pause();

    // await page.locator("div li").first().waitFor();
    // const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
    // expect(bool).toBeTruthy();
    // page.locator("text=checkout").click();

    // await page.locator("[placeholder='Select Country']").pressSequentially('ind', { delay: 150 });
    // const dropdown = page.locator(".ta-results");
    // await dropdown.waitFor();
    // const optionsCount = await dropdown.locator("button").count();
    // for (let i=0; i<optionsCount; ++i){
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     if (text == " India"){
    //         await dropdown.locator("button").nth(i).click();
    //         break;

    //     }
    // }
    // // await page.pause();    // This will pause the test execution and open the Playwright Inspector, allowing you to interact with the page and inspect elements. You can resume the test execution from the Inspector once you're done.

    // expect(page.locator(".user__name [type='text']").first()).toHaveText(email);   // Assertion for email id in checkout page.
    // await page.locator(".action__submit").click();
    // expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    // console.log(orderid);

    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const tbl_row = page.locator("tbody tr");

    for (let i=0; i<await tbl_row.count(); ++i){
        const roworderid = await tbl_row.nth(i).locator("th").textContent();
        if (orderId.includes(roworderid)){
            await tbl_row.nth(i).locator("button").first().click();
            break;
        }
    }

    // await page.pause();

    // await page.locator(".email-container").waitFor();
    const orderidDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderidDetails)).toBeTruthy();
    console.log("Orderid matched in order details page.");
});
