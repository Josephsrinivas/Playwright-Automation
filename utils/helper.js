

// -------------- Common Actions like Click,Fill,Check -----------------

import { expect } from "@playwright/test"   // for using assertion import export must

export class BasePage {              // this is the BASE PAGE content always all projects

    constructor (page)
    {
        this.page = page
    }

//----- Actions ----------

async click(selector)
{
    await this.page.locator(selector).click()
}

async fill(selector , value)
{
    await this.page.locator(selector).fill(value)
}

async check(selector)
{
    await this.page.locator(selector).check()
}

// async textContent(selector)
// {
//     await this.page.locator(selector).textContent()
// }

// async allTextContents(selector)
// {
//     await this.page.locator(selector).allTextContents()
// }


//------- Scroll ----------

async scroll(selector)
{
    await this.page.locator(selector).scrollIntoViewIfNeeded()

}

//------- Waits -------------

async waitForLocator(selector)
{
    await this.page.locator(selector).waitFor()
}

async waitForSelector(selector)
{
    await this.page.waitForSelector(selector)
}

async waitForTimeout(timeout)
{
    await this.page.waitForTimeout(timeout)
}


//------- Assertion -------

async isVisible(selector)
{
    await expect(this.page.locator(selector)).toBeVisible()
}

async isChecked(selector)
{
    await expect(this.page.locator(selector)).toBeChecked()
}

async toHaveTitle(title)
{
    await expect(this.page).toHaveTitle(title)
}

async toHaveURL(url)
{
    await expect(this.page).toHaveURL(url)
}


//-------------------------------------------------------






















































}

