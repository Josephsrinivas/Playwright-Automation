

// -------------- Page Contains test cases written and assertions ------------------//

import { test, expect} from "@playwright/test";
import { SauceLogin } from "../../pages/sauceLoginPage";         //sauceloginpage Class
import {userData} from "../../test-Data/testData.json"           // userdata json details



test.describe("SaucePage Login Functionality" , async () => {         // Multiple test script grouping to single box set.
   
       let login                                                  // custom fixture -- assign object reference in first.

for (const element of userData) 
  {

      console.log(element.username)          //Fetch Username
        
      test(`Login Validate with ${element.username}` , async ({page}) => {       //username as unique only, duplicate not allowed even username is Empty
                                                              // username will change based on user count. here it fetch username
        try
      {

        login = new SauceLogin(page)   // creating an object of the LoginPage class and passing the Playwright page to it.
       
        await login.navigatePage(process.env.UI_BaseURL)          // Call standard env file data -- for browser launch 
        await login.loginCredentials(element.username, element.password)   // fetch name & password
  

        if(element.expectedMsg === "Success")
          {
            await login.verifySuccessfullLogin()         // this is async function, so here way to call as await function
          }
        else if(element.expectedMsg === "error")
          {
            await login.verifyErrorLogin()
          }
      }

        catch(error)
      {
        console.log(error.message)
        await page.screenshot({ path : "images/" + "saucedemo_error.png"})
      }
    })
  
  }
})