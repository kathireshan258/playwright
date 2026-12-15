import { test, expect } from '@playwright/test';

test(
    'Basic e2e shopping cart', async function ({ browser }) {
        const URL = 'https://rahulshettyacademy.com/client';
        const locators = {
            loginPage: {
                regLink: 'a.text-reset',
                email: {
                    input: 'input[type="email"]'
                },
                password: {
                    input: 'input[type="password"]'
                },
                loginBtn: 'input[type="submit"]',
                passResetLink: 'a.forgot-password-link[href*="auth/password-new"]'
            },
            regPage: {
                regHeading: 'h1.login-title',
                fName: {
                    label: 'label[for="firstName"]',
                    input: 'input#firstName'
                },
                lName: {
                    label: 'label[for="lastName"]',
                    input: 'input#lastName'
                },
                email: {
                    label: 'label[for="email"]',
                    input: 'input#userEmail'
                },
                phoneNum: {
                    label: 'div.form-group:has(input#userEmail)+div>label[for="userPhone"]',
                    input: 'input#userMobile'
                },
                occupation: {
                    label: 'div.form-group:has(select[formcontrolname="occupation"]) label',
                    dropdown: 'div.form-group select[formcontrolname="occupation"]',
                    dropdownSelected: 'div.form-group select[formcontrolname="occupation"] option:checked'
                },
                gender: {
                    label: 'div.form-group:has(input[formcontrolname="gender"]) label[for="userPhone"]',
                    radioBtns: 'div.form-group input[formcontrolname="gender"]'
                },
                password: {
                    label: 'label[for="password"]',
                    input: 'input#userPassword'
                },
                confirmPass: {
                    label: 'label[for="confirmPassword"]',
                    input: 'input#confirmPassword'
                },
                ageInputCheckBox: 'input[type="checkbox"]',
                registerBtn: 'input#login',
                loginHereLink: 'a.text-reset'
            },
            productsPage: {
                item: {
                    section: 'div.card',
                    image: 'card-img-top',
                    body: {
                        section: 'card-body',
                        name: 'b',
                        price: 'div.text-muted',
                        buttons: 'button'
                    },
                },
                cartButton: 'button[routerlink="/dashboard/cart"]'
            },
            cartPage: {
                cartItems: {
                    section: 'div.cart',
                    item: {
                        cart: {
                        section: 'div.cartSection:not(.prodTotal,.removeWrap)',
                        heading: 'h3',
                        price: 'p:not(.stockStatus,.itemNumber)',
                        stockStatus: 'p.stockStatus:not(.itemNumber)',
                        itemNum: 'p.itemNumber:not(.stockStatus)'
                        },
                        total: {
                            section: 'div.prodTotal:not(.removeWrap)',
                            price: 'p'
                        },
                        btn: {
                            section: 'div.removeWrap',
                            buyNowBtn: 'button.btn-primary',
                            deleteBtn: 'button.btn-danger'
                        }
                    }
                }
            },
            paymentPage: {
                shippingInfo: {
                    countryInput: 'input[placeholder="Select Country"]',
                    searchResults: {
                        section: 'section.ta-results',
                        result: 'button'
                    },
                    paymentForm: {
                        inputs: 'form.ng-untouched input:not(.text-validated)',
                        applyCoupnBtn: 'button[type="submit"]',
                        placeOrderBtn: 'a.action__submit'
                    }
                }
            }
        }
        const expected = {
            loginPage: {
                regLinkTxt: 'Register here',
                urlEnd: '/#/auth/login',
                heading: 'Log in',
                password: {
                    lbl: 'Password',
                    placeholder: 'enter your passsword'
                },
                email: {
                    lbl: 'Email',
                    placeholder: 'email@example.com'
                },
                loginBtn: 'Login',
                passResetLink: 'Forgot password?'
            },
            regPage: {
                regHeading: 'Register',
                fNameLbl: 'First Name',
                lNameLbl: 'Last Name',
                emailLbl: 'Email',
                emailPlaceHolder: 'email@example.com',
                phoneNum: {
                    label: 'Phone Number',
                    placeHolder: 'enter your number'
                },
                occupation: {
                    label: 'Occupation',
                    placeHolder: 'Choose your occupation'
                },
                gender: {
                    label: 'Gender'
                },
                password: {
                    label: 'Password',
                    placeholder: 'Passsword'
                },
                confirmPassword: {
                    label: 'Confirm Password',
                    placeholder: 'Confirm Passsword'
                },
                registerBtn: 'Register',
                ageErrMsg: '*Please check above checkbox',
                ageCheckBox: ' I am 18 year or Older ',
                loginHereLink: 'Login here'
            },
            productPage: {
                cartText: 'Cart',
                item: {
                    name: 'ZARA COAT 3',
                    price: '$ 11500',
                    stock: ' In Stock'
                }
            },
            cartPage: {
                heading: 'My Cart',
                buyNowBtnTxt: 'Buy Now'
            },
            paymentPage: {
                shippingInfo: {
                    countryPlaceholder: 'Select Country',
                    applyCouponBtnTxt: 'Apply Coupon',
                    placeOrderBtnTxt: 'Place Order '
                }
            }
        };
        const inputs = {
            regpage: {
                form: {
                    fName: 'Registration',
                    lName: 'Testing',
                    email: 'registrationtesting@yopmail.com',
                    phoneNum: '9123456789',
                    occupation: '3: Engineer',
                    gender: 'male',
                    password: 'Random@123'
                }
            },
            paymentPage: {
                paymentForm: {
                    cvv: '123',
                    name: 'test',
                    coupon: 'testing'
                }
            }
        };


        const browserContext = await browser.newContext();
        const page = await browserContext.newPage();
        await page.goto(URL);
        expect(page).toHaveTitle('Let\'s Shop');
        expect(page).toHaveURL(`${URL}${expected.loginPage.urlEnd}`);
        const loginPageURL = page.url();
        expect(loginPageURL).toMatch(/\/#\/auth\/login$/);
        const regLink = page.locator(locators.loginPage.regLink);
        expect(regLink).toHaveText(expected.loginPage.regLinkTxt);
        await regLink.click();

        // Registration page
        expect(page.locator(locators.regPage.regHeading)).toHaveText(expected.regPage.regHeading);
        expect(page.locator(locators.regPage.fName.label)).toHaveText(expected.regPage.fNameLbl);
        expect(page.locator(locators.regPage.lName.label)).toHaveText(expected.regPage.lNameLbl);
        expect(page.locator(locators.regPage.fName.input)).toHaveAttribute('placeholder');
        expect(await page.locator(locators.regPage.fName.input).getAttribute('placeholder')).toEqual(expected.regPage.fNameLbl);
        expect(await page.locator(locators.regPage.lName.input).getAttribute('placeholder')).toEqual(expected.regPage.lNameLbl);
        expect(page.locator(locators.regPage.email.label)).toHaveText(expected.regPage.emailLbl);
        expect(await page.locator(locators.regPage.email.input).getAttribute('placeholder')).toEqual(expected.regPage.emailPlaceHolder);
        expect(page.locator(locators.regPage.phoneNum.label)).toHaveText(expected.regPage.phoneNum.label);
        expect(await page.locator(locators.regPage.phoneNum.input).getAttribute('placeholder')).toEqual(expected.regPage.phoneNum.placeHolder);
        expect(page.locator(locators.regPage.occupation.label)).toHaveText(expected.regPage.occupation.label);
        expect(await page.locator(locators.regPage.occupation.dropdownSelected).textContent()).toEqual(expected.regPage.occupation.placeHolder);
        expect(page.locator(locators.regPage.gender.label)).toHaveText(expected.regPage.gender.label);
        expect(page.locator(locators.regPage.password.label)).toHaveText(expected.regPage.password.label);
        expect(await page.locator(locators.regPage.password.input).getAttribute('placeholder')).toEqual(expected.regPage.password.placeholder);
        expect(page.locator(locators.regPage.confirmPass.label)).toHaveText(expected.regPage.confirmPassword.label);
        expect(await page.locator(locators.regPage.confirmPass.input).getAttribute('placeholder')).toEqual(expected.regPage.confirmPassword.placeholder);

        // Fill the details in the registration form
        await page.locator(locators.regPage.fName.input).fill(inputs.regpage.form.fName);
        await page.locator(locators.regPage.lName.input).fill(inputs.regpage.form.lName);
        await page.locator(locators.regPage.email.input).fill(inputs.regpage.form.email);
        await page.locator(locators.regPage.phoneNum.input).fill(inputs.regpage.form.phoneNum);
        await page.locator(locators.regPage.password.input).fill(inputs.regpage.form.password);
        await page.locator(locators.regPage.confirmPass.input).fill(inputs.regpage.form.password);
        await page.locator(locators.regPage.occupation.dropdown).selectOption(inputs.regpage.form.occupation);
        for (const radioBtn of await page.locator(locators.regPage.gender.radioBtns).all()) {
            const radioBtntxt = await radioBtn.inputValue();
            console.log(`radioBtnText: ${await radioBtn.inputValue()}`);
            if (radioBtntxt?.trim().toLowerCase() === inputs.regpage.form.gender) {
                await radioBtn.check();
                await page.waitForTimeout(5000);
                await expect(radioBtn).toBeChecked();
                console.log(`${await radioBtn.inputValue()} is checked`);
            } else {
                await expect(radioBtn).not.toBeChecked();
                console.log(`${await radioBtn.inputValue()} is not checked`);
            }
        }
        await expect(page.locator(locators.regPage.registerBtn)).toHaveText(expected.regPage.registerBtn);
        await page.locator(locators.regPage.registerBtn).click();
        await expect(page.locator(`text=${expected.regPage.ageErrMsg}`)).toHaveText(expected.regPage.ageErrMsg);

        // Issue: Issue with the div:has-text('${expected.regPage.ageCheckBox}') is:
        /**
         * Explanation:
         * In Playwright, "has:text(...)" matches any given element that contains the text either directly or inside the a child element. 
         * Because <div class="col-md-6"> sits inside <div class="row mb-2">, <div class="login-wrapper...">, etc., your div:has-text(...)
         * locator matches 5 elements, triggering Playwright's "strict mode violation error" (since "toHaveText(...)" expects a single element).
         * 
         * Descendants count as a match: ":hasText(...)" checks the element's entire subtree text, not just the text directly inside the tag. So any
         * outer <div> wrapping <div class="col-md-6"> I am 18 year or Older </div> also matches.
         */
        // await expect(page.locator(`div:has-text('${expected.regPage.ageCheckBox}')`)).toHaveText(expected.regPage.ageCheckBox);

        // Option A - match by text and no element tag provided
        await expect(page.getByText(expected.regPage.ageCheckBox, { exact: true })).toHaveText(expected.regPage.ageCheckBox);

        // Option B - Target the specific colmn div
        await expect(page.locator('div.col-md-6', { hasText: expected.regPage.ageCheckBox })).toHaveText(expected.regPage.ageCheckBox);

        // Option C - Filter to the innermost matching div
        await expect(page.locator('div', { hasText: expected.regPage.ageCheckBox }).filter({ hasNot: page.locator('div') })).toHaveText(expected.regPage.ageCheckBox);

        // this div element is just for label, there is an input[type="checkbox"] element to handle the check
        await page.locator('div', { hasText: expected.regPage.ageCheckBox }).filter({ hasNot: page.locator('div') }).click();
        await page.locator(locators.regPage.ageInputCheckBox).check();
        await expect(page.locator(locators.regPage.ageInputCheckBox)).toBeChecked();
        console.log(`Is Age checkbox checked: ${await page.locator(locators.regPage.ageInputCheckBox).isChecked()}`);
        await expect(page.locator(locators.regPage.registerBtn)).toHaveText(expected.regPage.registerBtn);
        await page.locator(locators.regPage.registerBtn).click();
        await expect(page.locator(locators.regPage.loginHereLink)).toHaveText(expected.regPage.loginHereLink);
        await page.locator(locators.regPage.loginHereLink).click();

        // Login page
        await expect(page.locator(`h1:has-text('${expected.loginPage.heading}')`)).toHaveText(expected.loginPage.heading);
        await expect(page.locator(`label:has-text('${expected.loginPage.email.lbl}')`)).toHaveText(expected.loginPage.email.lbl);
        expect(await page.locator(locators.loginPage.email.input).getAttribute('placeholder')).toEqual(expected.loginPage.email.placeholder);
        await expect(page.locator(`label:has-text('${expected.loginPage.password.lbl}')`)).toHaveText(expected.loginPage.password.lbl);
        expect(await page.locator(locators.loginPage.password.input).getAttribute('placeholder')).toEqual(expected.loginPage.password.placeholder);
        await expect(page.locator(locators.loginPage.loginBtn)).toHaveText(expected.loginPage.loginBtn);
        await expect(page.locator(locators.loginPage.passResetLink)).toHaveText(expected.loginPage.passResetLink);
        await page.locator(locators.loginPage.email.input).fill(inputs.regpage.form.email);
        await page.locator(locators.loginPage.password.input).fill(inputs.regpage.form.password);
        await page.locator(locators.loginPage.loginBtn).click();

        // item add to cart
        await expect(page.locator('section#sidebar p')).toContainText('Home');
        await page.locator(locators.productsPage.item.section).first().waitFor();
        const itemCount = await page.locator(locators.productsPage.item.section).count();
        console.log(`count: ${itemCount}`);
        for (let i = 0; i < itemCount; i++) {
            const item = page.locator(locators.productsPage.item.section).nth(i);
            const itemName = await item.locator(locators.productsPage.item.body.name).textContent();
            if(itemName === expected.productPage.item.name) {
                await expect(item.locator(locators.productsPage.item.body.price)).toHaveText(expected.productPage.item.price);
                const btns = await item.locator(locators.productsPage.item.body.buttons).all();
                for (const btn of btns) {
                    await expect(btn).toHaveText(/View|Add To Cart/);
                }
                await item.locator(locators.productsPage.item.body.buttons).last().click();
            }
        }
        await expect(page.locator(locators.productsPage.cartButton)).toContainText(expected.productPage.cartText);
        await page.locator(locators.productsPage.cartButton).click();

        // My cart page
        let itemNum;
        await expect(page).toHaveURL(`${URL}/#/dashboard/cart`);
        expect(page.locator(`h1:has-Text('${expected.cartPage.heading}')`)).toHaveText(expected.cartPage.heading);
        await page.locator(locators.cartPage.cartItems.section).locator(locators.cartPage.cartItems.item.cart.section).first().waitFor();
        const items = await page.locator(locators.cartPage.cartItems.section).locator(locators.cartPage.cartItems.item.cart.section).all();
        for (const item of items) {
            await expect(item.locator(locators.cartPage.cartItems.item.cart.heading)).toHaveText(expected.productPage.item.name);
            await expect(item.locator(locators.cartPage.cartItems.item.cart.price)).toHaveText(`MRP ${expected.productPage.item.price}`);
            await expect(item.locator(locators.cartPage.cartItems.item.cart.stockStatus)).toHaveText(expected.productPage.item.stock);
            expect(item.locator(locators.cartPage.cartItems.item.cart.itemNum)).not.toBeEmpty();
            itemNum = await item.locator(locators.cartPage.cartItems.item.cart.itemNum).textContent();
            const totalSection = page.locator(locators.cartPage.cartItems.section).locator(locators.cartPage.cartItems.item.total.section);
            await expect(totalSection.locator(locators.cartPage.cartItems.item.total.price)).toHaveText(expected.productPage.item.price);
            const btnSection = page.locator(locators.cartPage.cartItems.item.btn.section);
            await expect(btnSection.locator(locators.cartPage.cartItems.item.btn.buyNowBtn)).toHaveText(expected.cartPage.buyNowBtnTxt);
            await expect(btnSection.locator(locators.cartPage.cartItems.item.btn.deleteBtn)).toBeVisible();
            await btnSection.locator(locators.cartPage.cartItems.item.btn.buyNowBtn).click();

            // Payment page
            await expect(page.locator(locators.paymentPage.shippingInfo.countryInput)).toHaveAttribute('placeholder');
            expect(await page.locator(locators.paymentPage.shippingInfo.countryInput).getAttribute('placeholder')).toEqual(expected.paymentPage.shippingInfo.countryPlaceholder);
            await page.locator(locators.paymentPage.shippingInfo.countryInput).pressSequentially('Ind', {delay: 3000});
            const searchResultCount = await page.locator(locators.paymentPage.shippingInfo.searchResults.section).locator(locators.paymentPage.shippingInfo.searchResults.result).count();
            const indiaResult = await page.locator(locators.paymentPage.shippingInfo.searchResults.section).getByRole('button', {name: /^india$/i}) 
            for (let i = 0; i < searchResultCount; i++) {
                const resultText = await page.locator(locators.paymentPage.shippingInfo.searchResults.section)
                .locator(locators.paymentPage.shippingInfo.searchResults.result).nth(i).textContent();
                console.log(`resulText from dropdown: ${resultText}`);
                if(resultText?.trim().toLowerCase() === 'india') {
                    console.log(`Country selected from dropdown: ${resultText}`);
                    await page.locator(locators.paymentPage.shippingInfo.searchResults.section)
                    .locator(locators.paymentPage.shippingInfo.searchResults.result).nth(i).click();
                    break;
                }
            }
            const paymentInputsCount = await page.locator(locators.paymentPage.shippingInfo.paymentForm.inputs).count();
            for (let i = 0; i < paymentInputsCount; i++) {
                switch (i) {
                    case 0:
                        await page.locator(locators.paymentPage.shippingInfo.paymentForm.inputs).nth(i).fill(inputs.paymentPage.paymentForm.cvv);
                        break;
                    case 1:
                        await page.locator(locators.paymentPage.shippingInfo.paymentForm.inputs).nth(i).fill(inputs.paymentPage.paymentForm.name);
                        break;
                    case 2:
                        await page.locator(locators.paymentPage.shippingInfo.paymentForm.inputs).nth(i).fill(inputs.paymentPage.paymentForm.coupon);
                        break;
                    default:
                        break;
                }
            }
            // await page.pause();
            // console.log(`{india result is hidden}: ${await indiaResult.isHidden()}`);
            // await page.locator('section.ta-results button').nth(1).click();
            // if(! await indiaResult.isHidden()) {
            //     await indiaResult.click();
            // }
            await page.locator(locators.paymentPage.shippingInfo.paymentForm.applyCoupnBtn).focus();
            await expect(indiaResult).toBeHidden();
            await expect(page.locator(locators.paymentPage.shippingInfo.countryInput)).toHaveValue(/^india$/i);
            await expect(page.locator(locators.paymentPage.shippingInfo.paymentForm.applyCoupnBtn)).toHaveText(expected.paymentPage.shippingInfo.applyCouponBtnTxt);
            await page.locator(locators.paymentPage.shippingInfo.paymentForm.applyCoupnBtn).click();
            await expect(page.locator(locators.paymentPage.shippingInfo.paymentForm.placeOrderBtn)).toHaveText(expected.paymentPage.shippingInfo.placeOrderBtnTxt);
            await page.locator(locators.paymentPage.shippingInfo.paymentForm.placeOrderBtn).click();
            await expect(page.getByText('Thankyou for the order.')).toHaveText(' Thankyou for the order. ');
            await expect(page.locator('td.em-spacer-1[style*="text-align: center"]', {has: page.locator('label')}).nth(0)).toHaveText('You can see all the Orders in Orders History Page');
            await expect(page.locator('td.em-spacer-1[style*="text-align: center"]').filter({has: page.locator('label')}).nth(1)).not.toBeEmpty();
            const orderId = await page.locator('td.em-spacer-1[style*="text-align: center"]').filter({has: page.locator('label')}).nth(1).textContent();
            console.log(`Order Id: ${orderId}`);
        }
    }
);