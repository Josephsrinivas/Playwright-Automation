

import { test, expect}from "@playwright/test"

//Single File 

test("Handling File Uploading", async ({page}) => {

//Browser
await page.goto("https://testautomationpractice.blogspot.com/")

//Scroll
await page.locator('text=Upload Files').scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)


// Single File
await page.locator('[id="singleFileInput"]')
.setInputFiles('D:/Documents/TestingUpload/WordFile/Testing-question.docx')     // Upload file from Local to Server

//wait
await page.waitForTimeout(3000)

         //----------------------------------------------------------//


//Multiple File

 await page.locator('[id="multipleFilesInput"]')
.setInputFiles(['D:/Documents/TestingUpload/WordFile/Testing-question.docx' ,
                'D:/Documents/TestingUpload/WordFile/Testing-file.pdf'
               ])

//wait
await page.waitForTimeout(3000)

})