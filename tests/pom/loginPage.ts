import { Page, expect } from "@playwright/test";

export class loginPage{
    readonly page: Page;

    constructor(page:Page){
        this.page = page
    }

    async login(login: string, pass: string) {
    await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    await this.page.getByRole('textbox', {name: 'username'}).fill(login)
    await this.page.getByRole('textbox', {name: 'password'}).fill(pass)
    await this.page.getByRole('button', {name: 'Submit'}).click()
    await expect(this.page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
}
}
