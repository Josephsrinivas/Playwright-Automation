

import { test, expect } from "@playwright/test"

test ("Handling Single Dropdown" , async function ({page}){

//browser

await page.goto('https://testautomationpractice.blogspot.com/')

//Click or scroll

const dropdown = page.locator('[id="country"]')    // Country stored in reference varaible

await dropdown.scrollIntoViewIfNeeded()       // AUtomatic ScrollDown
await page.waitForTimeout(2000)

//1.Direct Text or Visible Text
 await dropdown.selectOption('India')
 await page.waitForTimeout(2000)

//2.Label                                            //{ key : "value" }
 await dropdown.selectOption( {label : "Japan"} )
 await page.waitForTimeout(2000)

 //3.Value
  await dropdown.selectOption( {value : "france"} )
  await page.waitForTimeout(2000)

// 4. Index
 await dropdown.selectOption( {indix : 2} )
  await page.waitForTimeout(2000)

//Assertion
await expect(page.locator('//select[@id="country"]//option')).toHaveCount(10)  //find out in inspect & pasted count value
                                                                             // but count will be provided in sheet
})

//--------------------------------------------------------------------------------------------------------/
 
test("Handling Multiple Dropdown", async ({page}) => {

//Browser
await page.goto('https://testautomationpractice.blogspot.com/')

//Scroll
await page.locator('text=Colors:').scrollIntoViewIfNeeded()   // Special Method applicable for text & id
await page.waitForTimeout(2000) 

const multiDropdown = page.locator('id=colors')   //used applicabe only "1_of_1" shown in Inspect., duplicate not allowed 

//1.Select Multiple Dropdown
await multiDropdown.selectOption( ["Red", "Green", "White", "Red", "Green"] )
await page.waitForTimeout(5000)

//2.UnSelect
await multiDropdown.selectOption( [] )
await page.waitForTimeout(5000)

//3.Select Duplicate Dropdown
await multiDropdown.selectOption( [{label : "Red"}, {Value: "green"}, {index:4}, {index:6} ])
await page.waitForTimeout(5000)

})

//------------------------------------------------------------------------------------------------------------//

test.only("Handling Dynamic Dropdown", async ({page}) => {

//Browser
await page.goto('https://www.amazon.in/')

//wait for Assertion
await page.locator('[id = "twotabsearchtextbox"]').waitFor({state: "visible"})  // specific element for wait

//Search
await page.locator('[id = "twotabsearchtextbox"]').pressSequentially('mobiles')
await page.waitForTimeout(5000)

//Get the Result

const result = await page.$$('//div[@class="left-pane-results-container"]//div[@role="button"]//span[@class="s-heavy"]')

//Select a Option

for (const element of result) 
{
    const txt = await element.textContent()   // get all text

  if(txt.includes('under 30000'))
  {
    await element.click()
    break
  }
}
await page.waitForTimeout(5000)

})