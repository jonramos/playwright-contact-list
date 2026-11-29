import { expect, type APIRequestContext } from '@playwright/test'
import { faker } from '@faker-js/faker'

export const API_URL = 'https://thinking-tester-contact-list.herokuapp.com'

type CreatedUserResponse = {
    user: {
        _id: string
        email: string
    }
    token: string
}

export type TestUser = {
    email: string
    password: string
    token: string
}

export async function createUser(request: APIRequestContext): Promise<TestUser> {
    const credentials = {
        email: faker.internet.email(),
        password: faker.internet.password(),
    }

    const response = await request.post(`${API_URL}/users`, {
        data: {
            firstName: 'Test',
            lastName: 'User',
            ...credentials,
        },
    })

    expect(response.status(), 'failed to create user').toBe(201)

    const responseBody: CreatedUserResponse = await response.json()
    expect(responseBody.user._id).toBeTruthy()
    expect(responseBody.token).toBeTruthy()

    return {
        ...credentials,
        email: responseBody.user.email,
        token: responseBody.token,
    }
}
