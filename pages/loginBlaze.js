

import {BasePage} from "../utils/helper"



export class LoginPage extends BasePage {


    constructor(page)                               // Here this page --> What actions can I perform on the login page?
    {
        super(page)

        this.loginNavLink = '[id="login2"]'
        this.usernameInput = '[id="loginusername"]'
        this.passwordInput = '[id="loginpassword"]'
        this.loginButton = '//button[text()="Log in"]'
        this.welcomeUserText = '[id="nameofuser"]'
    }

    async navigate()
    {
        await this.page.goto('/')
    }

    async login(user, pass)                              
    {
       await this.click(this.loginNavLink)
       await this.fill(this.usernameInput , user)
       await this.fill(this.passwordInput, pass)
       await this.click(this.loginButton)
       
       await this.isVisible(this.welcomeUserText)
       
    }

}