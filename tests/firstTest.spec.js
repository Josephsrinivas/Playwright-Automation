

import { test , expect } from "@playwright/test"

test ( 'verify Amazon Title & Url' , async function ( {page} ) {     //Fixture line..,  Page is a Common Fixture
   
    //page is representing a blank page

    // browser
      await page.goto('https://www.amazon.in/') // it will take to default Execute only 1.5s., otherwise it through error

    //Hard Time Wait
      await page.waitForTimeout(3000)    // take 3s full page execution script, it run time to show/load after 3s

    //Title & Url
      const pageTitle = await page.title()
      const pageUrl = await page.url()   // url is not promises so 3 dot will shown
     
    console.log('Page Title:'+ pageTitle);
    console.log('Page Url:' + pageUrl);



    //Assertion -- Actual -- title & url  -- Methods ( toBe & toHave )

    await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')
    await expect(page).toHaveURL('https://www.amazon.in/')

})