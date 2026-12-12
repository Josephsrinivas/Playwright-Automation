

import { test, expect, chromium, firefox, webkit } from "@playwright/test"    // browser liberary initialize in test case

test("Handling Windows/Tab", async ({}) => {            
  const browser = await chromium.launch({slowMo : 1200, channel : 'chromium', headless : false})  // msedge - firefox
  const context = await browser.newContext({permissions : []})  // cookies - permission,audio,video,geolocation give allow to new tab

  const page1 = await context.newPage()

  await page1.goto('https://practicetestautomation.com/practice-test-login/')

  await page1.locator('[id="username"]').fill('student')
  await page1.locator('[id="password"]').fill('Password123')
  await page1.locator('[id="submit"]').click()

  await expect(page1.locator('.post-title')).toHaveText('Logged In Successfully')



//   const browser = await firefox.launch({slowMo : 1200, channel : 'chromium', headless : false})  // msedge - firefox
//   const context = await browser.newContext({permissions : []})

   const page2 = await context.newPage()

  await page2.goto('https://www.saucedemo.com/')

  await page2.locator('[id="user-name"]').fill('standard_user')
  await page2.locator('[id="password"]').fill('secret_sauce')
  await page2.locator('[name="login-button"]').click() 

  await expect(page2).toHaveURL(/inventory/)

}) 

//-------------------------------------------------------------------------------------------------------//

test.only("Handling Related Tab", async ({browser}) => {   // Browser fixture

//Context
const context = await browser.newContext()      // Open New Browser window

//Page
const page = await context.newPage()         // Open New Tab

//Launch Browser
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

//Wait
await page.waitForSelector ('text = OrangeHRM, Inc')       // wait to particular element appear, load it properly

const [newPage] = await Promise.all( [
   context.waitForEvent('page') ,                       // wait for Full Page event load it properly                       
   page.locator('text = OrangeHRM, Inc').click()
])

//Hard Wait
await newPage.waitForLoadState()            //  wait until a new page/tab reaches a particular loading state it properly

//Close Popup
await newPage.click('//button[ not(@id="CybotCookiebotBannerCloseButtonE2E") and @aria-label="Close banner"]')  // athula id irukatho atha click pannu

//Fill
await newPage.locator('[name="EmailHomePage"]').fill('raviteja786@gmail.com')

//Click
await newPage.locator('[onclick="buttonClick()"]').click()

//backward
await newPage.goBack

//Forward
await newPage.goForward()

//Referesh
await newPage.reload()

//Swaitch to Previous Tab
await page.bringToFront()


//Username & Password
await page.getByPlaceholder('username').fill('Admin')
await page.getByPlaceholder('password').fill('admin123')
await page.getByRole('button' , {name :' Login '}).click()


})
//-------------------------------------------------------------------------------------------------------//







//Notes:-
// chrome beta -- pre version Navigate to check 
// chrome dev -- upcoming new version navigate to check
//permission denied -- means you have to give as --put empty bracket [].

//one tab action  first to open & complete then after only another tab action open to complete action --- In same browser
//but different browser run in paralelly tab  (WHEN YOU GIVE one test case in chrome & another in firefox)

// new Context --- Fresh Window browser (new Window)
// page/tab --- continue with context ( New Tab)
// Test Mode Always Run in Ingonito window -- Open window & closed -- at the time cookies cleared

//await chromium.launch({slowMo : 1200, channel : 'chromium', headless : false})  // msedge - firefox 
                // { slow motion like hard wait(one action complete another one - wait time), 
                //   channel like Browser (which browser to load)} --- this line Mostly default in test caseline

//chromium.launch -- context new Window launch

// click action open new tab -- Event

// diff btn waitFor & waitForSelector

// Wait for particular test script -- timeout 
// Wait for all test script-- global timeout

//waitForSelector -- It waits until a particular HTML element appears in the DOM or meets a specified state.
//context.waitForEvent('page') -- It waits for a particular browser context event to happen.., A browser context can contain multiple pages (tabs).