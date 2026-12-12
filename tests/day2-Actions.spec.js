

import {test , expect} from "@playwright/test"

test( 'Handling Fill & Sequence', async function({page}) {

//Browser
     await page.goto('https://testautomationpractice.blogspot.com/')

//Wait for assertion
     await page.waitForLoadState()

//fill
     await page.locator('[id="name"]').fill('Srini')

 //Hard Wait
    await page.waitForTimeout(3000)

//Sequential
    await page.locator('//input[@id="email"]').pressSequentially('srini123@gmail.com') //enter each single char one by one

//Hard Wait
    await page.waitForTimeout(3000)

})
////////////////////////////////////////////////////////////////////

test.only('Handling Radio & CheckBox', async function({page}) {

//Browser
     await page.goto('https://testautomationpractice.blogspot.com/')


//Radio
     await page.locator('css=[id="male"]').check()   // Action performed connect with bottom assertion

//Hard Time
    await page.waitForTimeout(2000)  // not neccessary Just Check

//Radio Assertion                                  // Continue with previous Action is Check or not
     await expect(page.locator('[id="male"]')).toBeChecked()  // .toBeChecked() --> Check box is Checked

/////------------------------------------------------------------------------///////

//Single Check
    await page.locator('xpath=//input[@id="sunday"]').check()

//Hard Time
    await page.waitForTimeout(2000)

//Single Check Assertion
    expect(await page.locator('xpath=//input[@id="sunday"]').isChecked()).toBeTruthy()   // Condition Checked is True,Ticked also True Passed
                                    //.toBeFalsy()--> Condition Checked is True but Our Expected is wrong so Error


//Multiple CheckBox
    const targets = [ page.locator('[id="tuesday"]') , page.locator('#thursday') , page.locator('input#saturday') ]
    
    for (const element of targets)     //forof
    {      
        await element.check()
        await expect(element).toBeChecked()
        await page.waitForTimeout(1000)
    }


//UnSelect CheckBox
        for (const element of targets) 
    {      
        await element.uncheck()
        await expect(element).not.toBeChecked()    // .not -->
        await page.waitForTimeout(1000)
    }
})