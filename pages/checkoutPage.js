

//--------- Page Contains locators and  page actions in .js file ------------------//

import { BasePage } from "../utils/helper";
import { userinfo } from "../test-Data/userDetails";



export class Checkoutpage extends BasePage
{
    constructor(page)     
    {                         // this.page = page; this line wroitten like this.
        super(page)            

        this.placeOrderLink = '//button[text()="Place Order"]'
        this.orderName      = '[id="name"]'
        this.orderCountry   = '[id="country"]'
        this.orderCity      = '[id="city"]'
        this.orderCard      = '[id="card"]'
        this.orderMonth     = '[id="month"]'
        this.orderYear      = '[id="year"]'
        this.popupDetails   = '//h5[text()="Place order"]'
        this.purchaseOrder  = '//button[text()="Purchase"]'
        this.ok             = '//button[text()="OK"]'

    }

//Order Details Filled

   async placeOrderDetails()
   {
     await this.click(this.placeOrderLink)
    // await this.waitForTimeout(2000)

                 await this.isVisible(this.popupDetails)

     await this.fill(this.orderName , userinfo.fName)
     //await this.waitForTimeout(2000)

     await this.fill(this.orderCountry, userinfo.country)
     //await this.waitForTimeout(2000)

     await this.fill(this.orderCity, userinfo.city)
    // await this.waitForTimeout(2000)

     await this.fill(this.orderCard, userinfo.cardNumber)
     //await this.waitForTimeout(2000)

     await this.fill(this.orderMonth, userinfo.month)
     //await this.waitForTimeout(2000)

     await this.fill(this.orderYear, userinfo.year)
    // await this.waitForTimeout(2000)


    // Purchase Button Clicked
    await this.click(this.purchaseOrder)
   // await this.waitForTimeout(2000)

   }

async takeScreenshot() 
{
   
    await this.page.screenshot( { path: 'images/' + 'demoblazeThank.jpeg' ,
        fullPage: true
     });
    
     await this.waitForTimeout(2500)
      
    //await this.click(this.ok) 
} 

}