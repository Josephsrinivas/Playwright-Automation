

// -------------- Page Contains test cases written and assertions ------------------//



//import {test,expect} from "@playwright/test"


import {test, expect} from "../../utils/fixture";
import {productdetails, userdata, userinfo} from "../../test-Data/userDetails";


           //Here This file -->  What should I test on the login, home, checkout pages?

                                                                            //indivual page fixture

test('Validating DemoBlaze E2E', async ({page, loginPage, checkoutPage, homePage }) => {      // custom fixture call.

await loginPage.navigate()
await loginPage.login(userdata.username, userdata.password)
                                                                        //indiuval method of each page
await homePage.printProducts()
await homePage.selectProduct(productdetails.product1)
await homePage.goToCart()

await checkoutPage.placeOrderDetails(userinfo.fName, userinfo.country, userinfo.city, userinfo.cardNumber,userinfo.month,userinfo.year)

await checkoutPage.takeScreenshot();


})