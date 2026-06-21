const { test, expect } = require('@playwright/test');

test('calendar validation',async({page}) =>{

    const monthNumber = "3";
    const date = "22";
    const year = "2027";
    const expectedList = [monthNumber, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()="+date+"]").click();

//     const inputs = page.locator(".react-date-picker__inputGroup__input")

// for (let index = 0; index <inputs.length; index++)
// {
// const value =inputs[index].getAttribute("value");
//  expect(value).toEqual(expectedList[index]);
// }

// })
const inputs = await page.locator(".react-date-picker__inputGroup input");
    for (let index = 0; index <inputs.length; index++)
        {
        const value =inputs[index].getAttribute("value");
        expect(value).toEqual(expectedList[index]);
        }
})