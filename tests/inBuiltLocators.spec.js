                    // Without inBuilt locators Attribute in webpage, have to used Locators of Css-Selector or Xpath 

import { test, expect} from "@playwright/test"

test ("Handling InBuilt Locators" , async function ({page}) {
    
//Browser
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')


//getByAltText()
    const logo = page.getByAltText('company-branding')
    await expect(logo).toBeVisible()                    
                                                   // check if logo is visible or not
            // or
    await expect(page.getByAltText('company-branding')).toBeVisible()


//getByPlaceholder()
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')


//getByRole()                                                    //Click means promises
    await page.getByRole('button' , {name: 'Login'}).click()   //Login is Text only  Role attribute only used .


//Hard Wait'
    await page.waitForTimeout(3000)


//getByLabel()
    await expect(page.getByLabel('Sidepanel')).toBeVisible()


//getByText()
    const username = await page.locator('[class="oxd-userdropdown-name"]').textContent()
    await expect(page.getByText(username)).toHaveText(username)


//getByTitle()
    await page.getByTitle('Help').click()


//getByTestid()
    //refer playwright.dev website


})