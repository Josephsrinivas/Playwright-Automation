

import {test , expect} from "@playwright/test"
import {SauceLogin} from "../../pages/sauceLoginPage"
import { getReadData } from "../../utils/excelReader"

test("Verify Sauce Login Page" , async ({page}) => {

   let login = new SauceLogin(page)
   
   const dt = await getReadData()     // proper wait for read data so await mandatory
   

await login.navigatePage(process.env.UI_BaseURL)              // standard format for env file
await login.loginCredentials(dt[0].USERNAME, dt[0].PASSWORD)        // json format so read in Array order



})