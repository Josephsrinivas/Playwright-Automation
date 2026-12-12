

import { test, expect}from "@playwright/test"

test("Handling Drag & Drop Actions ", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")


//Scroll -- movable box
await page.evaluate(()=> window.scrollBy(0 , 1500));
await page.waitForTimeout(2000)

//Source
const source = page.locator('[id="draggable"]')

//Target
const target = page.locator('[id="droppable"]')

//Approch 1
await page.dragAndDrop('[id="draggable"]' , '[id="droppable"]' )
await page.waitForTimeout(2000)

//Approch 2
await source.dragTo(target)
await page.waitForTimeout(3000)

})