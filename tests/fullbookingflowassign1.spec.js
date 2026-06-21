const{test, expect } = require('@playwright/test');

test.only('@Full Booking Flow', async({page}) => {

    const BASE_URL  = 'https://eventhub.rahulshettyacademy.com'
    const email = "pravin123@gmai.com";
    const password = "Hello@123";

    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("password").fill(password);
    await page.locator('#login-btn').click();
    expect(page.locator("//span[text()='Browse Events →']")).toBeVisible();

    await page.getByText('Admin').click();
    await page.locator("//*[text()='Manage Events']").first().click();

    expect(page.getByText('+ New Event').isVisible());

    // await page.getByLabel('Title').fill("Pravin's Event");     This is also working
    const event = "Pravin's Event";
    await page.locator("#event-title-input").fill(event)
    await page.locator("#admin-event-form textarea").fill("This is my first Pravin's Event at Pune");
    await page.getByLabel("City").fill("Pune");
    await page.getByLabel("Category").selectOption("Concert");
    // await page.pause();
    await page.getByLabel("Venue").fill("FC Road");
    await page.getByLabel("Event Date & Time").fill("2027-12-31T19:00");

    await page.getByLabel("Price").fill("100");
    await page.getByLabel("Total seats").fill("55");

    // await page.pause();
    await page.locator("#add-event-btn").click();
    await expect(page.getByText('Event created!')).toBeVisible();

    await expect(page.locator("//tbody/tr[1]")).toBeVisible();
    const myCart = page.getByText("Pravin's Event");
    if (event == myCart){
        console.log("Event matched.");
    }

   // ── Step 3: Go to Events page and find the newly created card ─────────────

    await page.goto(`${BASE_URL}/events`);
    
    const eventcards = page.getByTestId("event-card");
    await expect(eventcards.first()).toBeVisible();

    const targetcard = eventcards.filter({hasText:"Pravin's Event"}).first();
    await expect(targetcard).toBeVisible({timeout:5000});

    const seatsBeforeBooking = parseInt(targetcard.getByText('seat').first().innertext());
    await targetcard.getByTestId("book-now-btn").click(); 

  // ── Step 4: Fill the booking form ────────────────────────────────────────

    const ticketcount = page.locator("#ticket-count");
    await expect(ticketcount).toHaveText("1");

    await page.getByLabel("Full Name").fill("Pravin Patil");
    await page.locator("#customer-email").fill("pc123@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9988998899");
    await page.locator(".confirm-booking-btn").click();

 // ── Step 5: Verify booking confirmation  ─────────────

    const bookingrefe1 = page.locator(".booking-ref").first();
    await expect(bookingrefe1).toBeVisible();

    const bookingref = (await bookingrefe1.innerText()).trim();
    expect(bookingref.charAt(0)).toBe(event.trim().charAt(0).toUpperCase());

   // ── Step 6: Verify booking appears in My Bookings ────────────────────────
   
   page.getByRole("button",{name:"View My Bookings"}).click();
   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
   const allbookingevents = page.locator("#booking-card");
   await expect(allbookingevents.first()).toBeVisible();

   const matchingcard = allbookingevents.filter({has: page.locator('.booking-ref',{hasText: bookingRef})});
   await expect(matchingcard).toBeVisible();

   await expect(matchingcard).toHaveText(event);

    console.log(`Booking card found in My Bookings for ref: ${bookingref}`);

   // ── Step 7: Verify seat count reduced on Events page ─────────────────────
   
   await page.goto(`${BASE_URL}/events`);
   await expect(eventcards.first()).toBeVisible();

   const updatedcard = eventcards.filter({hasText:"Pravin's Event"}).first();
   await expect(updatedcard).toBeVisible();

   const seatsAfterBooking = parseInt(await updatedcard.getByText('seat').first().innerText());
   console.log(`Seats after booking: ${seatsAfterBooking}`);

// Booked 1 ticket — count must drop by exactly 1
   expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);


})