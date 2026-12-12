

import { test, expect}from "@playwright/test"
const path = require('path')                 // path is an node js liberary

test("Handling Download File", async ({page}) => {

//Browser
await page.goto("https://demoqa.com/upload-download")


//Event for Assertion

const [downloadFile] = await Promise.all( [
                                         // Hoistring event assigned before click
    page.waitForEvent('download') ,                   // 2.wait for event download, till download is going to perform
    page.locator('[id="downloadButton"]').click()     // 1.click download button
] )


//Re Store

const fulFileName  = await downloadFile.suggestedFilename()  // Downloaded File in server.,Name as either Number or Alpha

const fileExtension = path.extname(fulFileName)                   // Only Extension name
const fileName      = path.basename(fulFileName, fileExtension)   // Seperate file base_name & Extension

console.log( "File Extension :" , fileExtension )        // Print as output in Seperate format 
console.log( "File Name :" , fileName )

await expect(fileExtension).toBe(".jpeg")         // Assertion check given format is match or not

await downloadFile.saveAs('D:/Documents/TestingUpload/Downloads/' + fulFileName)    // Saved Local path


})