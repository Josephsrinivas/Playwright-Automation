

import { test, expect} from "@playwright/test"

test ("Handling Date Picker1", async ({page}) => {

// browser
  await page.goto("https://testautomationpractice.blogspot.com/")


//Scroll page move particular Section
  await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(2000)


//Open the Dates
  await page.locator('[id="datepicker"]').click()


//Direct Date Fill
//   await page.locator('[id="datepicker"]').fill("7/11/2018")
//   await page.waitForTimeout(2000)


//Manual to Automate Date Fill
  let date = "11"
  let month = "July"
  let year = "2031"

  while(true)  // immedidate run  & upto run condition Satisfy
{
    let currentMonth = await page.locator('[class = "ui-datepicker-month"]').textContent()
    let currentYear  = await page.locator('.ui-datepicker-year').innerText()

    if(currentMonth === month && currentYear === year)
    {
        break
    }

    await page.click('//span[text() = "Next"]')
    //await page.locator('//span[text() = "Prev"]').click()

}


//Select a Particular Date
await page.locator(`//a[@class = "ui-state-default" and @data-date = "${date}"]`).click()   //used and operator
await page.waitForTimeout(4000)


})

//---------------------------------------------------------------------------------------------------------//

test.only("Handling Date Picker2", async ({page}) => {

// browser
  await page.goto("https://testautomationpractice.blogspot.com/")


//Scroll page move particular Section
  await page.locator('[id="txtDate"]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(2000)


//Open the Dates
  await page.locator('[id="txtDate"]').click()


//1.Direct Selcted Month
const dropdownMonth = page.locator('.ui-datepicker-month')    // Month stored in reference varaible

 await dropdownMonth.selectOption('Jul')
 await page.waitForTimeout(2000)


 //2.Direct Selcted Year
 const dropdownYear = page.locator('[class = "ui-datepicker-year"]')    // Year stored in reference varaible

 await dropdownYear.selectOption( {index : 2} )
 await page.waitForTimeout(2000)


//Select a Particular Date Fill  //Manual to Automate Date Fill

   let date = "11"
 await page.locator(`//a[@class = "ui-state-default" and @data-date = "${date}"]`).click()
 await page.waitForTimeout(4000)










//Manual to Automate Date Fill
//   let date = "11"
//   let month = "July"
//   let year = "2031"

//   while(true)  // immedidate run  & upto run condition Satisfy
// {
//     let currentMonth = await page.locator('[class= "ui-datepicker-month"]').textContent()
//     let currentYear  = await page.locator('.ui-datepicker-year').innerText()

//     if(currentMonth === month && currentYear === year)
//     {
//         break
//     }

//     await page.click('//span[text() = "Next"]')
//     //await page.locator('//span[text() = "Prev"]').click()

// }

})
