

import { BasePage } from "../utils/helper";



export class Homepage extends BasePage
{

constructor(page)
{
    super(page)

    this.monitorNavLink = '//a[text() ="Monitors"]'
    this.laptopNavLink = '//a[text() ="Laptops"]'
    this.phonesNavLink = '//a[text() ="Phones"]'

    this.productLinkText = '[class="hrefch"]'
    this.addToCartBtn = 'text=Add to cart'
    this.cartNavLink  = '[id="cartur"]'

}    

// Product Fetch & Select product

async printProducts()
{
  console.log('-------- Monitors ----------')
  await this.click(this.monitorNavLink)
  await this.waitForTimeout(2000)

  const allText1 = await this.page.$$(this.productLinkText)
  for (const element of allText1) {
    const txt = await element.textContent()
    console.log(txt)
  }

  console.log('-------- Laptops ----------')
  await this.click(this.laptopNavLink)
  await this.waitForTimeout(2000)

  const allText2 = await this.page.$$(this.productLinkText)
  for (const element of allText2) {
    const txt = await element.textContent()
    console.log(txt)
  }

  console.log('-------- Phones ----------')
  await this.click(this.phonesNavLink)
  await this.waitForTimeout(2000)

  const allText3 = await this.page.$$(this.productLinkText)
  for (const element of allText3) {
    const txt = await element.textContent()
    console.log(txt)
  }

}

async selectProduct(prodName)                 // go back page select product then bottom two line enter
{
    await this.waitForSelector(this.productLinkText)  // wait for all product to print

    await this.click(`a:has-text("${prodName}")`)    //Select one product
    await this.waitForLocator(this.addToCartBtn)     //wait for add to cart 
}                                                    


//Add to cart

async goToCart() {
   
    await this.page.on('dialog', async(alert) => {
       console.log(await alert.message())
       //await this.waitForTimeout(1500)
       await alert.accept()
    })
  
    await this.click(this.addToCartBtn )

    await this.click(this.cartNavLink)
    await this.toHaveURL(/cart/)
    //await this.waitForTimeout(1500)
    
}
}

