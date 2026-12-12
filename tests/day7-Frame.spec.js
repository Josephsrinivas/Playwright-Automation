

import { test, expect}from "@playwright/test"

test("Handling Frames", async ({page}) => {

//Browser
await page.goto("https://ui.vision/demo/webtest/frames/")

//Count of frames
const framesCount = page.frames()
console.log("Frames Count is :", framesCount.length)
await page.waitForTimeout(3000)

//1. Single Frame
await page.frameLocator('[src="frame_2.html"]').locator('[name="mytext2"]').fill('Playwright')
await page.waitForTimeout(3000)

//2. Iframe -- Frame Inside Frame
                                    
await page.frameLocator('[src="frame_3.html"]').frameLocator('iframe').locator('[class="AB7Lab Id5V1"]').nth(1).click()
await page.waitForTimeout(3000)

await page.frameLocator('[src="frame_3.html"]').frameLocator('iframe').locator('[class="uHMk6b fsHoPb"]').first().check()
await page.waitForTimeout(3000)

})




// Notes:-

// frame tag & iframe tag & written only inside -- .frameLocator().
// iframe input tags, (Class & Id) are written in inside -- .locator().

// nth(1) -- Select index of 2nd checkbox.
// first() , last() -- Select First & Last index value., In Between Middle Values choose to select used nth() way.
                   // Eg, 1 to 10 value so 1 & 10 Select easy way , but 2 to 9 select as nth() way.