

import {test, expect} from '@playwright/test'

test("Handling Pagination Table" , async ({page}) =>
{
   //Browser
   await page.goto("https://testautomationpractice.blogspot.com/")

   //Pagination Table
   await page.locator('[id = "productTable"]').scrollIntoViewIfNeeded()
   await page.waitForTimeout(3000)


   //Column & Row Count                                                          // bottom to top hirachy >
   const columnCounts  =  page.locator("[id = 'productTable']>thead>tr>th")           // All headings
   const rowCounts     =  page.locator("//table[@id = 'productTable']//tbody//tr")    // 1st full row

   console.log("Column Count :" + await columnCounts.count())  // + used for output as String
   console.log("Row Count :" , await rowCounts.count())        // , used for output as number


// 1.Select a Particular Product    // filter() concept used specially for Table

    const selectProd1  = rowCounts.filter( {has : page.locator('td'), hasText : "$5.99", visible : true} )  // Consider All only as Text
    await selectProd1 .locator('input').check()
    await page.waitForTimeout(3000)


// 2.Select a Multiple Product
                                                   // Function inside Function
    async function multiProd(prodName)            // Pass Parameter for selected name shown
    {
        const selectProd2  = rowCounts.filter( { has : page.locator('td'), hasText : prodName, visible : true } ) 
        await selectProd2 .locator('input').check()
    }

    await multiProd("Smartphone")
    await multiProd("Wireless Earbuds")
    await page.waitForTimeout(3000)


// 3. Print Every Product Name

//      for(let i = 0; i < await rowCounts.count(); i++ )   // i{0} < rows{5 } - 0<5,1<5,2<5,3<5,4<5.
//      {
//       const tds = await rowCounts.nth(i).locator('td').allTextContents()            // 1. Output print as Array
//       console.log(tds)                                                             // tds - table datas
//      }                                                            

//  //----------------------------------------------------------------------------------------------//

//     const tdss = await rowCounts.nth(i).locator('td')    // tr[i]

//     for(let j=0; j < await tdss.count(); j++)          // j{0} < column{20}   enter into each Cell
//       {
//         const txt = await tdss.nth(j).textContent()    // tr[j]
//          console.log(txt)                                            // 2. Output print as Indivual Value
//       }
//------------------------------------------------------------------------------------------------//      

    const productText = await page.$$('//table[@id = "productTable"]//tbody//tr//td')   //td fpr space print indivual

       for (const element of productText) 
       {
          const printTxt = await element.textContent()                 // 3. Output print as Indivual Value
          console.log(printTxt) 
       }


// 4. Print All Product Name

   const pagesCount = page.locator('[id = "pagination"] li a')

   for(let k=0; k < await pagesCount.count(); k++)
   {
        if( k > 0 )
        {
            await pagesCount.nth(k).click()         // Click One by One Bottom Page Number
        }

       const productText = await page.$$('//table[@id = "productTable"]//tbody//tr//td')   //td fpr space print indivual

       for (const element of productText) 
       {
          const printTxt = await element.textContent()
          console.log(printTxt) 
       }

   }


   // 5. Print 3rd page 2nd row particular data printed

   const pagesCounts = page.locator('[id = "pagination"] li a')

   for(let k=0; k < await pagesCount.count(); k++)
   {
        if( k > 0 )
        {
            await pagesCounts.nth(2).click()         // Click One by One upto 3rd page 0,1,2
        }
    }
        
   // Locate 2nd column
    const products = page.locator('table tbody tr td:nth-child(2)');

    const prodcount = await products.count();

    for (let i = 0; i < prodcount; i++) 
    {

        const productName = (await products.nth(i).textContent()).trim();

        if (productName === 'Fitness Tracker') {
            console.log('Product found:', productName);
            break;
        }
    }

//-----------------------------------------------------------------------------------------------//

// // Locate checkboxes in table rows
//     const checkboxes = page.locator('table tbody tr input[type="checkbox"]');

//     const prodCheck = await products.count();

//     for (let i = 0; i < prodCheck; i++) {

//         const productName = (await products.nth(i).textContent()).trim();

//         // Compare product name
//         if (productName === 'Fitness Tracker') {

//             // Tick corresponding checkbox
//             await checkboxes.nth(i).check();

//             console.log('Checkbox selected for:', productName);

//             break;
//         }
//     }




})