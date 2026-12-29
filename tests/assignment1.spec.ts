import { test, expect, chromium } from '@playwright/test';

const URL = 'https://eventhub.rahulshettyacademy.com/login';

test.only('Event booking assignment 1', async ({ browser }) => {

    const expected = {
        loginPage: {
            title: 'EventHub — Discover & Book Events',
            heading: 'The #1 QA Practice Hub',
            desc: 'EventHub is a production-grade practice app designed',
            swaggerDocLink: {
                text: 'API Documentation (Swagger)',
                link: 'https://api.eventhub.rahulshettyacademy.com/api/docs'
            },
            signInForm: {
                email: {
                    lblTxt: 'Email',
                    placeholder: 'you@email.com'
                },
                passInput: {
                    lblTxt: 'Password',
                    placeholder: '••••••'
                },
                submitBtnTxt: 'Sign In',
                errorMsg: 'Invalid email or password',
                reg: {
                    text: 'Don\'t have an account? Register',
                    href: '/register'
                }
            }

        },
        regForm: {
            form: {
                email: {
                    placeholder: 'you@email.com',
                    lblTxt: 'Email'
                },
                pass: {
                    placeholder: 'Min 8 chars',
                    lblTxt: 'Password',
                    guidelines: ['At least 8 characters', 'One uppercase letter (A–Z)', 'One number (0–9)', 'One special character (!@#$%^&*…)']
                },
                heading: 'Create your account',
                desc: 'Get your own EventHub sandbox',
                confirmPass: {
                    placeholder: 'Repeat your password',
                    lablTxt: 'Confirm Password'
                },
                createActBtnTxt: 'Create Account',
                signIn: {
                    txt: 'Already have an account? Sign in',
                    link: '/login'
                }
            }
        },
        topMenu: [
            {
                text: 'Home',
                link: '/'
            },
            {
                text: 'Events',
                link: '/events'
            },
            {
                text: 'My Bookings',
                link:'/bookings'
            },
            {
                text: 'API Docs',
                link: 'https://api.eventhub.rahulshettyacademy.com/api/docs'
            }
        ],
        adminMenuTxt: 'Admin',
        newEventPage: {
            title: {
                lblTxt: 'Title*',
                placeholder: 'Event title'
            },
            desc: {
                lblTxt: 'Description',
                placeholder: 'Describe the event…'
            },
            category: {
                lblTxt: 'Category*',
                defaultOption: 'Conference'
            },
            city: {
                lblTxt: 'City*',
                placeholder: 'e.g. Bangalore'
            },
            venue: {
                lblTxt: 'Venue*',
                placeholder: 'Venue name & address'
            },
            price: {
                lblTxt: 'Price ($)*',
                placeholder: '0.00'
            },
            seats: {
                lblTxt: 'Total Seats*',
                placeholder: 'e.g. 500'
            },
            imageUrl: {
                lblTxt: 'Image URL (optional)',
                placeholder: 'https://…'
            },
            eventDateTime: {
                lblTxt: 'Event Date & Time*'
            },
            addEventBtnTxt: '+ Add Event'
        }
    };

    const locators = {
        loginPage: {
            signInForm: {
                section: 'div[class*="shadow-sm border"]',
                heading: 'h1',
                desc: 'p',
                submitBtn: 'button#login-btn',
                reg: {
                    text: 'form+p',
                    link: 'a[href="/register"]'
                }
            }
        },
        regPage: {
            form: {
                section: 'div.bg-white',
                heading: 'h1',
                desc: 'p',
                pass: {
                    guidelines: 'ul#password-guidelines li'
                },
                createActBtn: 'button#register-btn'
            }
        },
        topMenus: 'div[class*="md:flex"] a',
        homePage: {
            displayEmail: 'span#user-email-display',     
        },
        newEventPage: {
            heading: 'section>div.bg-white>h2',
            maxEventInfo: 'section>div.bg-white>div.items-start',
            categoryDrpDwn: 'select#category',
            events: {
                created: {
                    section: 'tbody tr:has(button)',
                    name: 'td:first-of-type>span:first-of-type',
                    category: 'td:nth-of-type(2)>span',
                    location: 'td:nth-of-type(3)',
                    date: 'td:nth-of-type(4)',
                    price: 'td:nth-of-type(5)',
                    availableSeats: 'td:nth-of-type(6)>span',
                    buttons: 'td:nth-of-type(7) button'
                }
            }
        }
    };

    const inputs = {
        signIn: {
            valid: {
                email: 'assignment1@yopmail.com',
                pass: 'Welcome-123'
            },
            invalid: {
                email: 'dummy@yopmail.com',
                pass: 'Refund@123'
            }
        },
        newEvent: {
            title: 'Playwright Basics - ' + Math.round(Math.random() * 100),
            desc: 'Practicing playwright basics',
            category: 'Workshop',
            city: 'Coimbatore',
            venue: 'Grant Plaza',
            price: 40,
            totalSeats: 5,
            date: () => {
                const d = new Date();
                d.setDate(d.getDate() + 2);
                const pad = (n: number) => String(n).padStart(2,'0');

                const year = d.getFullYear();
                const month = pad(d.getMonth() + 1);
                const date = pad(d.getDate());
                const hours = pad(d.getHours());
                const minutes = pad(d.getMinutes());

                return `${year}-${month}-${date}T${hours}:${minutes}`;
            }
        }
    };


    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(URL);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(expected.loginPage.title);
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText(expected.loginPage.heading)).toHaveText(expected.loginPage.heading + 'for Automation Engineers');
    await expect(page.getByText(expected.loginPage.desc)).toHaveText(expected.loginPage.desc + '  so you can sharpen your testing skills on real-world scenarios — before your next interview or project.');
    await expect(page.getByRole('link', { name: expected.loginPage.swaggerDocLink.text, exact: true, disabled: false })).
        toHaveAttribute('href', expected.loginPage.swaggerDocLink.link);
    await expect(page.getByLabel(expected.loginPage.signInForm.email.lblTxt)).toHaveAttribute('placeholder', expected.loginPage.signInForm.email.placeholder);
    await expect(page.getByPlaceholder(expected.loginPage.signInForm.passInput.placeholder)).toBeVisible();
    await expect(page.locator(locators.loginPage.signInForm.submitBtn)).toHaveText(expected.loginPage.signInForm.submitBtnTxt);
    let regex = new RegExp(`^${expected.loginPage.signInForm.email.lblTxt}$`);
    await expect(page.locator('label', { hasText: regex })).toBeVisible();
    regex = new RegExp(`^${expected.loginPage.signInForm.passInput.lblTxt}$`);
    await expect(page.locator('label', { hasText: regex })).toBeVisible();

    // Invalid login
    await page.getByLabel(expected.loginPage.signInForm.email.lblTxt).fill(inputs.signIn.invalid.email);
    await page.getByLabel(expected.loginPage.signInForm.passInput.lblTxt).fill(inputs.signIn.invalid.pass);
    await page.locator(locators.loginPage.signInForm.submitBtn).click();
    await expect(page.getByText(expected.loginPage.signInForm.errorMsg)).toBeVisible();
    await expect(page.getByText(expected.loginPage.signInForm.errorMsg)).toBeHidden({timeout: 10_000});
    // await expect(page.getByText(expected.loginPage.signInForm.errorMsg)).toBeVisible({timeout: 10000, visible: false});
    // await expect(page.getByText(expected.loginPage.signInForm.errorMsg)).not.toBeVisible({timeout: 10_000});
    await expect(page.locator(locators.loginPage.signInForm.reg.text)).toHaveText(expected.loginPage.signInForm.reg.text);
    await expect(page.locator(locators.loginPage.signInForm.reg.link)).toHaveAttribute('href', '/register');
    await page.locator(locators.loginPage.signInForm.reg.link).click();
    await expect(page).toHaveURL(/\/register/);

    // Registration flow
    const regForm = page.locator(locators.regPage.form.section);
    await expect(regForm.locator(locators.regPage.form.heading)).toHaveText(expected.regForm.form.heading);
    await expect(regForm.locator(locators.regPage.form.desc).nth(0)).toHaveText(expected.regForm.form.desc);
    await expect(page.getByPlaceholder(expected.regForm.form.email.placeholder)).toBeVisible();
    await expect(page.getByPlaceholder(expected.regForm.form.pass.placeholder)).toBeVisible();
    await expect(page.getByText(expected.regForm.form.email.lblTxt, {exact: true})).toBeVisible();
    await expect(page.getByText(expected.regForm.form.pass.lblTxt, {exact: true})).toBeVisible();
    const passGuidelines = await page.locator(locators.regPage.form.pass.guidelines).all();
    await expect(page.locator(locators.regPage.form.pass.guidelines)).toHaveCount(expected.regForm.form.pass.guidelines.length);
    const passGuidelinesNum = await page.locator(locators.regPage.form.pass.guidelines).count();
    for(let i = 0; i < passGuidelinesNum; i++) {
        expect(await passGuidelines.at(i)?.textContent()).toEqual(expected.regForm.form.pass.guidelines.at(i));
    }
    await expect(page.getByPlaceholder(expected.regForm.form.confirmPass.placeholder)).toBeVisible();
    await expect(page.getByText(expected.regForm.form.confirmPass.lablTxt, {exact: true})).toBeVisible();
    await expect(page.locator(locators.regPage.form.createActBtn)).toHaveText(expected.regForm.form.createActBtnTxt);
    await page.getByPlaceholder(expected.regForm.form.email.placeholder).fill(inputs.signIn.valid.email);
    await page.getByPlaceholder(expected.regForm.form.pass.placeholder).fill(inputs.signIn.valid.pass);
    await page.getByPlaceholder(expected.regForm.form.confirmPass.placeholder).fill(inputs.signIn.valid.pass);
    await page.locator(locators.regPage.form.createActBtn).click();
    await expect(regForm.locator(locators.regPage.form.desc).nth(1)).toHaveText(expected.regForm.form.signIn.txt);
    await expect(regForm.locator(locators.regPage.form.desc).nth(1).locator('a')).toHaveAttribute('href', '/login');
    await regForm.locator(locators.regPage.form.desc).nth(1).locator('a').click();

    // Valid login
    await page.getByLabel(expected.loginPage.signInForm.email.lblTxt).fill(inputs.signIn.valid.email);
    await page.getByPlaceholder(expected.loginPage.signInForm.passInput.placeholder).fill(inputs.signIn.valid.pass);
    await page.locator(locators.loginPage.signInForm.submitBtn).click();
    await expect(page.locator(locators.homePage.displayEmail)).toHaveText(inputs.signIn.valid.email);
    const topMenus = await page.locator(locators.topMenus).all();
    const topMenuCount = await page.locator(locators.topMenus).count();
    expect(topMenuCount).toEqual(expected.topMenu.length);
    for(let i =0; i < topMenuCount; i++) {
        expect(await topMenus.at(i)?.textContent()).toEqual(expected.topMenu.at(i)?.text);
        expect(await topMenus.at(i)?.getAttribute('href')).toEqual(expected.topMenu.at(i)?.link);
    }
    await expect(page.getByRole('button', {name: expected.adminMenuTxt, exact: true})).toBeVisible();
    await page.getByRole('button', {name: expected.adminMenuTxt, exact: true}).click();
    await page.getByRole('link', {name: 'Manage Events', exact: true}).nth(0).click();
    await expect(page.locator('label', {hasText: 'Title'})).toHaveText(expected.newEventPage.title.lblTxt);
    await expect(page.locator('label',{hasText: expected.newEventPage.desc.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.category.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.city.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.venue.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.eventDateTime.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.price.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.seats.lblTxt})).toBeVisible();
    await expect(page.locator('label', {hasText: expected.newEventPage.imageUrl.lblTxt})).toBeVisible();
    const title = page.getByLabel(expected.newEventPage.title.lblTxt);
    await expect(title).toHaveAttribute('placeholder', expected.newEventPage.title.placeholder);
    const desc = page.getByPlaceholder(expected.newEventPage.desc.placeholder);
    await expect(desc).toHaveAttribute('placeholder', expected.newEventPage.desc.placeholder);
    const category = page.locator(locators.newEventPage.categoryDrpDwn);
    await expect(category.locator('option:checked')).toHaveText(expected.newEventPage.category.defaultOption);
    const city = page.getByPlaceholder(expected.newEventPage.city.placeholder);
    await expect(city).toHaveAttribute('placeholder', expected.newEventPage.city.placeholder);
    const venue = page.getByLabel(expected.newEventPage.venue.lblTxt);
    await expect(venue).toHaveAttribute('placeholder', expected.newEventPage.venue.placeholder);
    const price = page.getByPlaceholder(expected.newEventPage.price.placeholder);
    await expect(price).toHaveAttribute('placeholder', expected.newEventPage.price.placeholder);
    const seats = page.getByPlaceholder(expected.newEventPage.seats.placeholder);
    await expect(seats).toHaveAttribute('placeholder', expected.newEventPage.seats.placeholder);
    const imageUrl = page.getByLabel(expected.newEventPage.imageUrl.lblTxt);
    await expect(imageUrl).toHaveAttribute('placeholder', expected.newEventPage.imageUrl.placeholder);
    const addEventBtn = page.getByRole('button', {name: expected.newEventPage.addEventBtnTxt});
    await expect(addEventBtn).toBeVisible();

    // Fill the form
    const newEventData = inputs.newEvent;
    const tileData = newEventData.title;
    await title.fill(tileData);
    await desc.fill(newEventData.desc);
    await category.selectOption(newEventData.category);
    await city.fill(newEventData.city);
    await venue.fill(newEventData.venue);
    await price.fill(newEventData.price.toString());
    await seats.fill(newEventData.totalSeats.toString());

    const eventDate = page.getByLabel(expected.newEventPage.eventDateTime.lblTxt);
    const date: string = newEventData.date()
    await eventDate.fill(date);
    await addEventBtn.click();
    const createdEvent = page.locator(locators.newEventPage.events.created.section, {hasText: tileData});
    await expect(createdEvent.locator(locators.newEventPage.events.created.name)).toHaveText(tileData);
    await expect(createdEvent.locator(locators.newEventPage.events.created.category)).toHaveText(
        inputs.newEvent.category);
    await expect(createdEvent.locator(locators.newEventPage.events.created.location)).toHaveText(inputs.newEvent.city);
    await expect(createdEvent.locator(locators.newEventPage.events.created.price)).toHaveText('$' + inputs.newEvent.price);
    await expect(createdEvent.locator(locators.newEventPage.events.created.availableSeats))
    .toHaveText(inputs.newEvent.totalSeats.toString() + '/' + inputs.newEvent.totalSeats);
    await expect(createdEvent.locator(locators.newEventPage.events.created.buttons).first()).toHaveText('Edit');
    await expect(createdEvent.locator(locators.newEventPage.events.created.buttons).last()).toHaveText('Delete');

    const formatter = Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
    const formattedExpectedDate = formatter.format(new Date(date));
    await expect(createdEvent.locator(locators.newEventPage.events.created.date)).toHaveText(formattedExpectedDate);
    // await page.pause();
    await browser.close();
});