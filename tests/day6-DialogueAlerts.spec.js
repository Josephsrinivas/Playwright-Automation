

import { test, expect}from "@playwright/test"

//Simple ALert Box

test("Handling Simple Alert", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")

//Scroll
await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

//Simple Alert                                      // Hoistring Method --  First perform Event Listner
page.on('dialog', async (a) => {                   // page.on('dialog' --- Its only Event, Remaing all are Listner.
    expect(a.type()).toEqual('alert')              // default given name of simple alert
    expect(a.message()).toContain('I am an alert box!')
    await page.waitForTimeout(1500)
    await a.accept()
})  
    
await page.locator('[id="alertBtn"]').click()        // -- Second perform Action 

//wait
await page.waitForTimeout(2000)
})

//------------------------------------------------------------------------------------------------------------/

//Confirmation ALert Box

test("Handling Confirmation Alert", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")

//Scroll
await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

//Confirm Alert
page.once('dialog', async (b) => {         // Once - only First Click only Once. remiang leave it             
    expect( b.type()).toEqual('confirm')   // default given name of confirm alert
    expect( b.message()) .toContain('Press a button!')
    await page.waitForTimeout(1500)
    await b.dismiss()
})
  
await page.locator('[id="confirmBtn"]').click()
await page.locator('[id="confirmBtn"]').click()
await page.locator('[id="confirmBtn"]').click()
await page.locator('[id="confirmBtn"]').click()

//wait
await page.waitForTimeout(2000)
})

//---------------------------------------------------------------------------------------------------------------//

//Prompt ALert Box

test("Handling Prompt Alert", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")

//Scroll
await page.locator('[id="promptBtn"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)

//Prompt Alert
page.once('dialog', async (c) => {                     
    expect( c.type()).toEqual('prompt')   // default given name of prompt alert
    expect( c.message()) .toContain('Please enter your name:')
    expect( c.defaultValue()).toContain('Harry Potter')
    await page.waitForTimeout(1500)
    await c.accept("Aadi")
})
  
await page.locator('[id="promptBtn"]').click()

//wait
await page.waitForTimeout(2000)
})

//---------------------------------------------------------------------------------------------------------------//