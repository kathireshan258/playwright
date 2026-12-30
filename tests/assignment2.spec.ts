// Event booking and refund eligibility

import {test, expect, Locator} from '@playwright/test';

test.only('Event booking and refund eligibility', async ({browser}) => {
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();

    const URL = 'https://eventhub.rahulshettyacademy.com/login';
    const inputs = {
        signIn: {
            email: 'assignment1@yopmail.com',
            pass: 'Welcome-123'
        },
        booking: {
            fullName: 'Kathireshan M',
            email: 'kathir@yopmail.com',
            phNum: '+91 9356787689',
            ticketCount: 3
        }
    }

    const locators = {
        signInPage: {
            emailInput: 'input#email',
            passInput: 'input#password',
            signInBtn: 'button#login-btn'
        },
         homePage: {
            title: 'a[href="/"] span'
        },
        topMenu: {
            section: 'nav',
            events: ' a#nav-events',
            bookings: 'a#nav-bookings',
            home: 'a#nav-home'
        },
        events: {
            section: 'div.grid',
            event: ' article a',
            eventFlex: 'div.flex-col',
            bookNowBtn: 'a#book-now-btn'
        },
        event: {
            section: 'main',
            heading: 'h1',
            BookTicket: {
                section: 'div[class="lg:col-span-1"]',
                heading: 'h2',
                price: 'h2+span',
                perTicket: 'div:has(h2)+p',
                form: {
                    section: 'form',
                    allPriceSpan: 'div.border span'
                }
            }
        },
        myBookings: {
            desc: 'h1+p',
            booking: {
                section: 'div#booking-card'
            }
        }
    }

    const expectedTexts = {
        singInPage: {
            title: 'EventHub — Discover & Book Events',
            urlEnd: '/login',
            signInBtn: 'Sign In'
        },
        homePage: {
            title: 'EventHub'
        },
        topMenu: {
            events: 'Events',
            bookings: 'My Bookings',
            home: 'Home'
        },
        events: {
            partialTxt: 'Playwright Basics',
            bookNowBtn: 'Book Now'
        },
        event: {
            heading: 'Playwright Basics - 97',
            bookTicket: {
                heading: 'Book Tickets',
                price: '$40',
                perTicket: 'per ticket',
                form: {
                    fullName: {
                        lblTxt: 'Full Name*',
                        placeholder: 'Your full name'
                    },
                    email: {
                        lblTxt: 'Email*',
                        placeholder: 'you@email.com'
                    },
                    phNum: {
                        lblTxt: 'Phone Number*',
                        placeholder: '+91 98765 43210'
                    },
                    confBookingBtn: 'Confirm Booking'
                }
            }
        },
        myBookings: {
            heading: 'My Bookings',
            desc: 'View and manage all your ticket bookings',
            cancelBtn: 'Cancel Booking',
            viewDetails: 'View Details'
        }
    }

    // SignIn to the application
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(expectedTexts.singInPage.title);
    await expect(page).toHaveURL(new RegExp(`${expectedTexts.singInPage.urlEnd}$`));
    await page.locator(locators.signInPage.emailInput).fill(inputs.signIn.email);
    await page.locator(locators.signInPage.passInput).fill(inputs.signIn.pass);
    await page.locator(locators.signInPage.signInBtn, {hasText: expectedTexts.singInPage.signInBtn}).click();
    await expect(page.locator(locators.homePage.title, {hasText: expectedTexts.homePage.title})).toBeVisible();

    // --------------------------------------------------------------------
    // Home page - menu navigation
    await expect(page.locator(locators.topMenu.section).locator(locators.topMenu.events)).toHaveText(expectedTexts.topMenu.events);
    await page.locator(locators.topMenu.section).locator(locators.topMenu.events).click();
    await expect(page.locator(locators.events.section).locator(locators.events.event, {hasText: expectedTexts.events.partialTxt}).nth(0)).toBeVisible();
    console.log(`Selected Event: ${await page.locator(locators.events.section).locator(locators.events.event, {hasText: expectedTexts.events.partialTxt}).nth(0).textContent()}`);
    let booknowBtn : Locator | null = page.locator(locators.events.section).locator(locators.events.eventFlex, {hasText: expectedTexts.events.partialTxt}).nth(0).locator(locators.events.bookNowBtn);
    await expect(booknowBtn).toHaveText(expectedTexts.events.bookNowBtn);
    let availableSeats : number | null = parseInt(await page.locator(locators.events.section).locator(locators.events.eventFlex, {hasText: expectedTexts.events.partialTxt}).nth(0).locator('span.text-xs').textContent() ?? '');
    console.log(`available seats: ${availableSeats}`);
    await booknowBtn.click();
    booknowBtn = null;

    // --------------------------------------------------------------------

    // Selected Event page
    await expect(page.locator(locators.event.section).locator(locators.event.heading)).toHaveText(expectedTexts.event.heading);
    let bookTicketSection : Locator | null = page.locator(locators.event.section).locator(locators.event.BookTicket.section);
    await expect(bookTicketSection.locator(locators.event.BookTicket.heading)).toHaveText(expectedTexts.event.bookTicket.heading);
    await expect(bookTicketSection.locator(locators.event.BookTicket.price)).toHaveText(expectedTexts.event.bookTicket.price);
    await expect(bookTicketSection.locator(locators.event.BookTicket.perTicket)).toHaveText(expectedTexts.event.bookTicket.perTicket);
    bookTicketSection = null;

    // Ticket Booking form - validation & Booking
    await expect(page.locator('label', {hasText: expectedTexts.event.bookTicket.form.email.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expectedTexts.event.bookTicket.form.fullName.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expectedTexts.event.bookTicket.form.phNum.lblTxt})).toBeVisible();
    let fullName: Locator | null = page.getByRole('textbox', {name: expectedTexts.event.bookTicket.form.fullName.lblTxt, exact: true});
    await expect(fullName).toBeVisible();
    let email: Locator | null = page.getByRole('textbox', {name: expectedTexts.event.bookTicket.form.email.lblTxt, exact: true});
    await expect(email).toBeVisible();
    let phNum: Locator | null = page.getByRole('textbox', {name: expectedTexts.event.bookTicket.form.phNum.lblTxt, exact: true});
    await expect(phNum).toBeVisible();
    await expect(fullName).toHaveAttribute('placeholder', expectedTexts.event.bookTicket.form.fullName.placeholder);
    await expect(email).toHaveAttribute('placeholder', expectedTexts.event.bookTicket.form.email.placeholder);
    await expect(phNum).toHaveAttribute('placeholder', expectedTexts.event.bookTicket.form.phNum.placeholder);
    let allPriceSpans: Promise<Locator[]> | null = page.locator(locators.event.section).locator(locators.event.BookTicket.form.section)
    .locator(locators.event.BookTicket.form.allPriceSpan).all();

    expect(await (await allPriceSpans).at(0)?.textContent()).toEqual(`${expectedTexts.event.bookTicket.price} × 1 ticket`);
    expect(await (await allPriceSpans).at(1)?.textContent()).toEqual(expectedTexts.event.bookTicket.price);
    expect(await (await allPriceSpans).at(2)?.textContent()).toEqual('Total');
    expect(await (await allPriceSpans).at(3)?.textContent()).toEqual(expectedTexts.event.bookTicket.price);

    await page.locator('button', {hasText: '+'}).click({clickCount: 3-1});
    await fullName.fill(inputs.booking.fullName);
    await email.fill(inputs.booking.email);
    await phNum.fill(inputs.booking.phNum);

    expect(await(await allPriceSpans).at(0)?.textContent()).toEqual(`${expectedTexts.event.bookTicket.price} × ${inputs.booking.ticketCount} tickets`);
    expect(await(await allPriceSpans).at(1)?.textContent()).toEqual(`\$${40 * inputs.booking.ticketCount}`);
    expect(await(await allPriceSpans).at(2)?.textContent()).toEqual('Total');
    expect(await(await allPriceSpans).at(3)?.textContent()).toEqual(`\$${40 * inputs.booking.ticketCount}`);
    await page.getByRole('button', {name: expectedTexts.event.bookTicket.form.confBookingBtn, exact: true}).click();

    // -----------------------------------------------------------

    // Moved to home and verifying the left over seats

    await expect(page.locator(locators.topMenu.home)).toHaveText(expectedTexts.topMenu.home);
    await page.locator(locators.topMenu.home).click();
    await expect(page.locator(locators.events.section).locator(locators.events.eventFlex, {hasText: expectedTexts.events.partialTxt}).nth(0).locator('span.text-xs')).toContainText((availableSeats - inputs.booking.ticketCount).toString());

    await expect(page.locator(locators.topMenu.section).locator(locators.topMenu.bookings)).toHaveText(expectedTexts.topMenu.bookings);
    await page.locator(locators.topMenu.section).locator(locators.topMenu.bookings).click();
    fullName = null, email = null, phNum = null;

    // -----------------------------------------------------------

    // Canceling the booking and verifying the seats are addedup again

    // My Bookings page

    await expect(page.locator(locators.event.section).locator(locators.event.heading)).toHaveText(expectedTexts.myBookings.heading);
    await expect(page.locator(locators.event.section).locator(locators.myBookings.desc)).toHaveText(expectedTexts.myBookings.desc);
    await expect(page.locator(locators.myBookings.booking.section).locator('button').nth(0)).toHaveText(expectedTexts.myBookings.viewDetails);
    await expect(page.locator(locators.myBookings.booking.section).locator('button').nth(1)).toHaveText(expectedTexts.myBookings.cancelBtn);
    await page.locator(locators.myBookings.booking.section).locator('button').nth(1).click();
    await page.locator('button#confirm-dialog-yes').click();

    // Redirected to home page and verifying the seats count
    await page.locator(locators.topMenu.home).click();
    await expect(page.locator(locators.events.section).locator(locators.events.eventFlex, {hasText: expectedTexts.events.partialTxt}).nth(0).locator('span.text-xs'))
    .toContainText(availableSeats.toString());
});
