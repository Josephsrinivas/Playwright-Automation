

import {test as base, expect} from "@playwright/test"
import { LoginPage, loginPage } from "../pages/loginBlaze"
import { Homepage } from "../pages/homePage"
import { Checkoutpage } from "../pages/checkoutPage"


export const test = base.extend (                   // base.extend -- Create your own fixture
{
    loginPage : async ( {page} , use ) => {              // use() = Give the fixture to the test
        await use (new LoginPage (page))
    },

    homePage : async ( {page} , use ) => {
        await use (new Homepage (page))
    },

    checkoutPage : async ( {page} , use ) => {
        await use (new Checkoutpage (page))
    },

})