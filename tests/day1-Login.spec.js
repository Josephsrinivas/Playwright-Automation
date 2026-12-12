
import { test, expect } from "@playwright/test"

test("SauceDemo Login Function" , async function ( {page} )
{

//browser launch
    await page.goto('https://www.saucedemo.com/')

// UserName & Password
    await page.locator('[id="user-name"]').fill('standard_user')     // fill -promises
    await page.locator('[name="password"]').fill('secret_sauce')

//Login Button
    await page.locator('[class="submit-button btn_action"]').click()

//Wait for assertion
    await page.waitForURL('https://www.saucedemo.com/inventory.html')   

//Print Products

    //Approch 1:- In Array Brackets
 const prodName = await page.locator('[data-test="inventory-item-name"]').allTextContents()    // allTextContents -promise
                                                                                               //take all product name
 console.log(prodName)     


    //Apprach 2:- In List of Order
 const prodText = await page.$$('[data-test="inventory-item-name"]')
   for( const element of prodText )
   {
    const txt = await element.textContent()
    console.log(txt)
   }
   
//Logout
    await page.locator('[id="react-burger-menu-btn"]').click()
    await page.locator('[data-test="logout-sidebar-link"]').click()

})


// npx playwright test Login.spec.js --headed --project=chromium
//try.playwright.tech