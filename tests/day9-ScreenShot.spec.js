

import {test , expect} from "@playwright/test"

//Visible Page

test( 'take Visible Page', async function({page}) {
 
//browser
await page.goto('https://www.amazon.in/')

//wait Assertion
await page.waitForSelector('[id="twotabsearchtextbox"]')

//Screenshot
await page.screenshot( { path: 'images/' + 'visiblePage.png' })

})

//--------------------------------------------------------------------------------------------//

//Particular Portion Page

test( 'take Particular Portion Page', async function({page}) {
 
//browser
await page.goto('https://www.amazon.in/')

//wait
await page.locator('[id="twotabsearchtextbox"]').waitFor()
//await page.waitForTimeout(10000)

//Screenshot
await page.locator('[class="nav-logo-base nav-sprite"]')
.screenshot( { path: 'images/' + 'particularPortion.jpeg' })

})

//---------------------------------------------------------------------------------------//

test.skip( 'Full Portion Page', async function({page}) {
 
//browser
await page.goto('https://www.amazon.in/')

//wait
await page.waitForTimeout(5000)

//Screenshot
await page.screenshot( { path: 'images/' + 'fullPage.jpg', fullPage : true })

})

//-----------------------------------------------------------------------------------------------//


// VIDEO capture

test.skip( 'Take Video Record', async function({page}) {
 
//browser
await page.goto('https://www.amazon.in/')

//wait
await page.waitForSelector('[id="twotabsearchtextbox"]')

//Fill
await page.locator('[id="twotabsearchtextbox"]').fill('mobiles')
await page.keyboard.press('Enter')

//wait
await page.waitForTimeout(3000)

//Close
await page.close()

//video Record
await page.video().saveAs("images/test-video.webm") //.mp4

})

//-----------------------------------------------------------------------------------------------//