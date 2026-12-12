

import { test, expect}from "@playwright/test"

test("Handling Keyboard Actions ", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")

//Fill
await page.locator('[id="name"]').fill("Vimalan")
await page.waitForTimeout(2000)

//Select that text content
await page.keyboard.press('Control+KeyA')             // Main Key Used -- Press,Up & Down
await page.waitForTimeout(2000)

//Copy the Text
await page.keyboard.press('Control+KeyC')
await page.waitForTimeout(2000)

//Move to next 
await page.keyboard.down('Tab')
await page.keyboard.up('Tab')
await page.waitForTimeout(2000)

//Paste the Copied Text
await page.keyboard.press('Control+V')
await page.waitForTimeout(2000)

})

//-----------------------------------------------------------------------------------------------------------//


//Mouse Hover Actions

test("Handling Mouse Actions ", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")


//Scroll Action on Wheel automatic
await page.mouse.wheel(0, 800)     // X & Y axis
await page.waitForTimeout(2000)


//Hover
await page.locator('[class="dropbtn"]').hover()         // hover -- method
await page.waitForTimeout(2000)


//Select Option -- Laptops
await page.locator('//a[text()="Laptops"]').click()
await page.waitForTimeout(2000)

})

//------------------------------------------------------------------------------------------------------//


//Mouse Double Click Actions

test("Handling Double Click Actions ", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")


//Scroll Action on Wheel automatic
await page.mouse.wheel(0, 1000)     // X & Y axis
await page.waitForTimeout(2000)


//Clear Text
await page.locator('[id="field1"]').clear()
await page.waitForTimeout(2000)


//Fill text
await page.locator('[id="field1"]').pressSequentially('Immanuvel')
await page.waitForTimeout(2000)

//Double Click
await page.locator('text=Copy Text').dblclick()
await page.waitForTimeout(2000)

})

//--------------------------------------------------------------------------------------------------------------//

// Right Click Actions

test("Handling Right Click Actions ", async ({page}) => {

//Browser
await page.goto("https://www.google.com/")


// Right Click
await page.locator('[id="ti6dpd"]').click( {button : 'right'})       // Property of click 
await page.waitForTimeout(2000)
})

//--------------------------------------------------------------------------------------------------------------//