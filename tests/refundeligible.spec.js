const{test, expect} = require('@playwright/test');

    const BASE_URL = "https://eventhub.rahulshettyacademy.com"
    const email = "pravin123@gmai.com";
    const password = "Hello@123";

// Helper -------------------------------------------------------------

    async function login(page){

        await page.goto(`${BASE_URL}/login`);

        await page.getByLabel("email").fill(email);
        await page.getByLabel("Password").fill(password);
        await page.locator("#login-btn").click();

        await expect(page.getByRole("link",{name:"Browse Events →"})).toBeVisible();
        
    } 

test('@Refund Eligible', async({page}) =>{

// Step 2 — Book first event with 1 ticket (default)

    await login(page);

    await page.goto(`${BASE_URL}/events`);
    const eventcards = page.getByTestId("event-card").first();
    await eventcards.getByTestId("book-now-btn").click();

    await page.getByLabel("Full Name").fill("test1");
    await page.getByLabel("Email").fill("test1@abc.com");
    await page.getByLabel("Phone Number").fill("9988998877");
    await page.locator("#confirm-booking").click();

    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible();

// Step 3 — Navigate to booking detail

    await page.goto(`${BASE_URL}/bookings`);
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const eventcardbooking = page.getByTestId("booking-card").first();
    await eventcardbooking.locator("//button[text()='View Details']").click();
    await expect(page.getByText("Booking Information")).toBeVisible();

//Step 4 — Validate booking ref

    // const bookingref_number =  page.getByText("D-KZ1C0D").innerText().trim();
    // const event_title =  page.getByText("Dilli Diwali Mela").innerText().trim();
    
    // expect(bookingref_number.charAt(0)).toBe(event_title.charAt(0));

    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const eventTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

//Step 5 — Check refund eligibility 

    await page.getByTestId("check-refund-btn").click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.getByTestId("refund-result")).toBeVisible();
    await expect(page.getByTestId("refund-result")).toContainText("Eligible for refund.");

})


test('@Group ticket booking is NOT eligible for refund', async ({page}) => {

    // Step 6 — Book first event with 1 ticket (default)

    await login(page);

    await page.goto(`${BASE_URL}/events`);
    const eventcards = page.getByTestId("event-card").first();
    await eventcards.getByTestId("book-now-btn").click();

    await page.locator("//button[text()='+']").click();
    await page.locator("//button[text()='+']").click();
    await page.getByLabel("Full Name").fill("test1");
    await page.getByLabel("Email").fill("test1@abc.com");
    await page.getByLabel("Phone Number").fill("9988998899");
    await page.locator("#confirm-booking").click();

    await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible();
    // Step 3 — Navigate to booking detail

    await page.goto(`${BASE_URL}/bookings`);
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);

    const eventcardbooking = page.getByTestId("booking-card").first();
    await eventcardbooking.locator("//button[text()='View Details']").click();
    await expect(page.getByText("Booking Information")).toBeVisible();

//Step 4 — Validate booking ref

    // const bookingref_number =  page.getByText("D-KZ1C0D").innerText().trim();
    // const event_title =  page.getByText("Dilli Diwali Mela").innerText().trim();
    
    // expect(bookingref_number.charAt(0)).toBe(event_title.charAt(0));

    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const eventTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

//Step 5 — Check refund eligibility 

    await page.getByTestId("check-refund-btn").click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.getByTestId("refund-result")).toBeVisible();
    await expect(page.getByTestId("refund-result")).toContainText("Not eligible for refund");  
    await expect(page.getByTestId("refund-result")).toContainText("Group bookings (3 tickets) are non-refundable.");
})





