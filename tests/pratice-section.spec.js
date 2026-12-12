

import { test, expect } from '@playwright/test'

test.skip ( "Practice-Section" , async ({page}) => {

//browser
await page.goto("https://www.amazon.in/")


//Select Searchbar

//await page.getByRole('value', {name: 'balloons for birthday'}).fill('balloons for birthday')  how to used Byrole 

 await page.getByPlaceholder('Search Amazon.in').fill('balloons for birthday')


//Hard wait
await page.waitForTimeout(2000)

page.getByRole()

//Click Button
await page.locator('#nav-search-submit-button').click()


//Hard wait
await page.waitForTimeout(2000)


//text
await page.locator('//h2[contains(@aria-label, "Flyloons Blue Sky Blue White Balloons Pack of 50 for birthday")]').click()

})

//---------------------------------------------------------------------------------------------------------------//


//---------------- E2E Website for Product Purchase ---------------------//

test.skip("Pratice E2E Website" , async ({page}) => {

    //const userName = "Raviteja18"
    //const passWord = "Trend@123"
    
//Browser
await page.goto("https://www.demoblaze.com/")


//Click on Login & Fill Credential

await page.locator('[id="login2"]').click()
await page.locator('[id="loginusername"]').fill("Raviteja18")  // or) .fill(userName) 
await page.locator('[id="loginpassword"]').fill("Trend@123")
await page.waitForTimeout(2000)

await page.locator('//button[@onclick="logIn()"]').click()
await page.waitForTimeout(2000)


//Print All Visible Product

   const productName = await page.$$('[class="hrefch"]')
   for (const element of productName) 
    {
        const txt = await element.textContent()
        console.log(txt)
    }


//Select Product and verify URL 

   await page.locator('//a[text()="Sony xperia z5"]').click()

   await expect(page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=6')                      //Check th URL
  //await expect(page.locator('//h2[text()="Sony xperia z5"]')).toBeHaveText('Sony xperia z5');   //Check the Text

   console.log('Successfully navigated to Product page!');


//Handle Alert in After Clicking Add-To-Cart Button

   page.on('dialog', async (a) => {
     expect(a.type()).toEqual('alert')                            
     expect(a.message()).toContain("Product added")                // --1
     await page.waitForTimeout(1500) 
     await a.accept()
   })
                                                        // } Hoistring Event asssign first , Click perform Next

//Click Add To Cart 
   await page.locator('[onclick="addToCart(6)"]').click()         // --2
   await page.waitForTimeout(2000)



//Select Cart Link & Verify Navigation page --> to check if any Section,img,Text in navigated page is Available or Not

    await page.locator('[id="cartur"]').click()
    await page.waitForTimeout(2000)

//Verify page  
    await expect(page.locator('//h2[text()="Products"]')).toBeVisible();
  

//Click Place Order

  await page.locator('//div[@class="col-lg-1"]//child::button[text()="Place Order"]').click()
  await page.waitForTimeout(2000)


//Handle Popup Modal-Form
  await page.locator('[id="orderModalLabel"]').isVisible()    // Place_order Word is visible 

//Form Filling
  await page.locator('[id="name"]').fill("Raviteja18")
  await page.waitForTimeout(2000)

  await page.locator('[id="country"]').fill("abc")
  await page.waitForTimeout(2000)

  await page.locator('[id="city"]').fill("abc")
  await page.waitForTimeout(2000)

  await page.locator('[id="card"]').fill("abc")
  await page.waitForTimeout(2000)

  await page.locator('[id="month"]').fill("abc")
  await page.waitForTimeout(2000)

  await page.locator('[id="year"]').fill("abc")
  await page.waitForTimeout(2000)


// Screenshot & Purchase Button Click  in Hoistring Method

await page.locator('button[onclick="purchaseOrder()"]').click()
await page.waitForTimeout(1500)

await page.screenshot( { path: 'images/' + 'demoblazePortion.jpeg' })
await page.waitForTimeout(1500)

await page.locator('//button[text()="OK"]').click()
})




//Notes:-
//1.Navigated successfully
    // await expect(page).toHaveURL() --- to verify that the browser navigated to the expected URL. 
   // await expect(locator).toBeVisible() --- to confirm that the destination page loaded successfully.
//you can verify that a page has navigated successfully after clicking a button,  
                                                        // using waitForURL(), toHaveURL(), or waitForNavigation().

//Screenshot of last step or middle page step no need to give goto page just give only page.screenshot path.
//------------------------------------------------------------------------------------------------------------------//




    //-----------------ticketNew Website Booking ---------------------------//


test.skip("Handling TicketNew Website", async ( {page} ) => {          //async function ({page}) {}-- without arrow

//Browser
await page.goto("https://www.ticketnew.com/movies/chennai")
await page.waitForTimeout(1200)

//Assertion check website url
await expect(page.getByText("Now Showing in Chennai")).toBeVisible();
await page.waitForTimeout(1200)

//Search Box
await page.locator('//div[@class="dds-hidden xl:dds-flex"]//descendant::div[text()="Search for movies, cinemas and more"]').click();
await page.waitForTimeout(1500)

//Popup Search Box
await page.locator('//div[@class="dds-relative"]//div[contains(@class,"dds-gap-4 dds-px-3")]//descendant::input[contains(@class,"dds-rounded-lg dds-outline-none dds-transition-all")]').fill('ram')
await page.waitForTimeout(1200)

//Apprach 2:- In List of Order
 const movieName = await page.$$('//div[@class="dds-flex dds-flex-col dds-gap-4"]//div[contains(@class,"dds-h-full item-cards")]//child::h5')
   for( const element of movieName )
   {
    const txt = await element.textContent()
    console.log(txt)
   }

//Click Ramyana Text 
await page.locator('//div[contains(@class,"dds-h-full item-cards")]//child::h5[contains(@class,"dds-leading-normal dds-my-0") and text()="Ramayana"]').click()
await page.waitForTimeout(2000)

//Language Popup Button
await page.locator('//div[@role="presentation"]//button[@aria-label="Proceed"]').click()
await page.waitForTimeout(1500)


//Intontionaly Click another date   
//const button = page.locator('//div[text()="NOV"]//ancestor::div[contains(@class,"_datesMonthWrap")]//following-sibling::a//child::div[text()="28"]')
const button = page.locator('//div[text()="DEC"]//ancestor::div[contains(@class,"_datesMonthWrap")]//following-sibling::a//child::div[text()="3"]')
await button.click();
await page.waitForTimeout(1500)



// Click Nov-29 Sun box
// const button = page.locator('//div[@aria-label="Sunday29"]')
// await button.click();


// Check Thursday3 box is enable
const butcheck = await page.locator('//div[@aria-label="Thursday3"]')
await butcheck.isEnabled();


//AGS Cinemas Maduravoyal Clicked
//await page.locator('//a[contains(text(), "Kamala Cinemas")]//ancestor::div[contains(@class,"module__4rcn9q__col1")]//following-sibling::ul//descendant::div[contains(@class, "greenCol")]').click()  // only one showtime

await page.locator('//a[contains(text(), "AGS Cinemas, Maduravoyal")]//ancestor::div[contains(@class,"module__4rcn9q__col1")]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

const cinema = await page.locator('//a[contains(text(), "AGS Cinemas, Maduravoyal")]//ancestor::div[contains(@class,"module__4rcn9q__col1")]//following-sibling::ul//descendant::div[text()="11:40 AM"]')
await cinema.click()
await page.waitForTimeout(1500)


//Select Seat -- row L
await page.locator('//div[text()="L"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

const seat = await page.locator('//div[contains(@class,"Goz8cW__tooltipWrap")]//descendant::span[contains(@aria-label,"class DIAMOND 3D, row L, column 6")]//label[text()="2"]')
await seat.click()
await page.waitForTimeout(1500)


// Click Proceed Button
const ProceedBtn = await page.locator('//button[@aria-label="Proceed"]')
await ProceedBtn.click()
await page.waitForTimeout(1500)

//OTP 
 await page.getByPlaceholder('Enter mobile number').fill('8148129825')
 await page.waitForTimeout(12*10000)
//await page.locator('//div[@class="dds-flex dds-flex-col dds-gap-1"]//descendant::input[@placeholder="Enter mobile number"]')
})

//--------------------------------------------------------------------------------------------------//



//--------------  SauceDemo_Site ----------------- //


