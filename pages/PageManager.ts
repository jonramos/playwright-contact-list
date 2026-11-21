import { Page } from "@playwright/test"
import { HomePage } from "./HomePage"
import { ContactListPage } from "./ContactListPage"

export class PageManager {

    readonly homePage: HomePage
    readonly contactListPage: ContactListPage

    constructor(page: Page) {
        this.homePage = new HomePage(page)
        this.contactListPage = new ContactListPage(page)
    }

}