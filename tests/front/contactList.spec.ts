import { test, expect } from '@playwright/test'
import { PageManager } from '../../pages/PageManager'
import { faker } from '@faker-js/faker'

test.describe('Contact List', () => {
    test('should add a new contact', async ({ page }) => {
        const pm = new PageManager(page)
        const contactData = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            dateOfBirth: faker.date.past().toISOString().split('T')[0],
            email: faker.internet.email(),
            phone: faker.phone.number({ style: 'mobile' }),
            streetAddress1: faker.location.streetAddress(),
            city: faker.location.city(),
            stateOrProvince: faker.location.state(),
            postalCode: faker.location.zipCode(),
            country: faker.location.country(),
        }

        await pm.contactListPage.goto()

        await page.getByRole('button', { name: 'Add a new Contact' }).click()
        await page.getByRole('textbox', { name: '* First Name:' }).fill(contactData.firstName)
        await page.getByRole('textbox', { name: '* Last Name:' }).fill(contactData.lastName)
        await page.getByRole('textbox', { name: 'Date of Birth:' }).fill(contactData.dateOfBirth)
        await page.getByRole('textbox', { name: 'Email:' }).fill(contactData.email)
        await page.getByRole('textbox', { name: 'Phone:' }).fill(contactData.phone)
        await page.getByRole('textbox', { name: 'Street Address 1:' }).fill(contactData.streetAddress1)
        await page.getByRole('textbox', { name: 'City:' }).fill(contactData.city)
        await page.getByRole('textbox', { name: 'State or Province:' }).fill(contactData.stateOrProvince)
        await page.getByRole('textbox', { name: 'Postal Code:' }).fill(contactData.postalCode)
        await page.getByRole('textbox', { name: 'Country:' }).fill(contactData.country)
        await page.getByRole('button', { name: 'Submit' }).click()

        await page.waitForURL(/.*contactList/)

        const targetRow = page.locator('#myTable tr', { hasText: contactData.email })

        await expect(targetRow).toBeVisible()
        await expect(targetRow).toContainText(contactData.firstName)
        await expect(targetRow).toContainText(contactData.lastName)
        await expect(targetRow).toContainText(contactData.dateOfBirth)
        await expect(targetRow).toContainText(contactData.phone)
        await expect(targetRow).toContainText(contactData.streetAddress1)
        await expect(targetRow).toContainText(contactData.city)
        await expect(targetRow).toContainText(contactData.stateOrProvince)
        await expect(targetRow).toContainText(contactData.postalCode)
        await expect(targetRow).toContainText(contactData.country)
    })

})

