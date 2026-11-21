import { Page } from "@playwright/test"

export class ContactListPage {

    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async goto() {
        await this.page.goto('https://thinking-tester-contact-list.herokuapp.com/contactList')
    }
}