import { faker } from '@faker-js/faker'

export type ContactData = {
    firstName: string
    lastName: string
    dateOfBirth: string
    email: string
    phone: string
    streetAddress1: string
    city: string
    stateOrProvince: string
    postalCode: string
    country: string
}

export function createContactData(): ContactData {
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
    return contactData
}