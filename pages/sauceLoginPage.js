

import { expect } from "@playwright/test"            // Only "expect" assertion support in "JS" file

export class SauceLogin {                // export -- to pass this "class to spec.js" file in tests/Data-Driven folder

    constructor(page)
    {                                                    // Assign File Path in Constructor
        this.page = page
        this.UserName = '[id="user-name"]'
        this.password = '[id="password"]'
        this.loginBtn = '[id="login-button"]'
        this.errorMsg = '[data-test="error"]'    // All 4 kinds of error message
    }

//login Page
async navigatePage(url)
{
  await this.page.goto(url)
} 

//Enter Username
async enterUser(user)         // pass parameter                               
{
  await this.page.locator(this.UserName).fill(user)          // Call Constructor, above Property & pass parameter
} 

//Enter Password
async enterPassword(pass)
{
  await this.page.locator(this.password).fill(pass)
} 

//Click Btn
async clickLoginBtn()
{
  await this.page.locator(this.loginBtn).click()
} 


async loginCredentials(user, pass)        // Create like constructor, call all above method here with passing parameter
{
  await this.enterUser(user)
  await this.enterPassword(pass)          //Above assign async function, so here way to call as await function
  await this.clickLoginBtn()
} 


//Validate Error

async verifySuccessfullLogin()                  // Async function 
  {
    await expect(this.page).toHaveURL(/inventory/)
  }

async verifyErrorLogin()
  {
    const error = await this.page.locator(this.errorMsg).textContent()       // get all error message
    console.log(error)

    await expect(this.page.locator(this.errorMsg)).toHaveText(error)        //all message contains word "error"
  }

}


//Notes:-
//module.exports = SauceLogin ()       // Older approch
// testData.json -- Dont Repeat, username be unique empty username "" also consider as duplicate so must give name.
                              // password be allowed to duplicate