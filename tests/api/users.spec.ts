import { test, expect } from '@playwright/test'
import { API_URL, createUser, TestUser } from '../../helpers/user'

let user: TestUser

test.beforeEach(async ({ request }) => {
    user = await createUser(request)
    expect(user.email).toBeTruthy()
    expect(user.token).toBeTruthy()
})

test.describe('Users API', () => {
    test.describe('POST /users', () => {

        test('returns 400 when the email already exists', async ({ request }) => {
            const response = await request.post(`${API_URL}/users`, {
                data: {
                    firstName: 'Test',
                    lastName: 'User',
                    email: user.email,
                    password: user.password,
                },
            })
            const responseBody = await response.json()

            expect(response.status()).toBe(400)
            expect(responseBody.message).toBe('Email address is already in use')
        })
    })

    test.describe('POST /users/login', () => {
        test('logs in successfully', async ({ request }) => {
            const response = await request.post(`${API_URL}/users/login`, {
                data: {
                    email: user.email,
                    password: user.password,
                },
            })
            const responseBody = await response.json()

            expect(response.status()).toBe(200)
            expect(responseBody.token).toBeTruthy()
        })

        test('returns 401 for incorrect credentials', async ({ request }) => {
            const response = await request.post(`${API_URL}/users/login`, {
                data: {
                    email: user.email,
                    password: `${user.password}-incorrect`,
                },
            })

            expect(response.status()).toBe(401)
        })
    })

    test.describe('POST /users/logout', () => {
        test('logs out the authenticated user', async ({ request }) => {
            const logoutResponse = await request.post(`${API_URL}/users/logout`, {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            })

            expect(logoutResponse.status()).toBe(200)

            const currentUserResponse = await request.get(`${API_URL}/users/me`, {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            })

            expect(currentUserResponse.status()).toBe(401)
        })
    })

    test.describe('DELETE /users/me', () => {
        test('deletes the authenticated user', async ({ request }) => {
            test.step('deletes the user', async () => {
                const deleteResponse = await request.delete(`${API_URL}/users/me`, {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                })
                expect(deleteResponse.status(), 'user was not deleted').toBe(200)
            })
            
            test.step('attempt to log in with deleted user', async () => {
            const loginResponse = await request.post(`${API_URL}/users/login`, {
                data: {
                    email: user.email,
                    password: user.password,
                },
                })
                expect(loginResponse.status(), 'deleted user was able to log in').toBe(401)
            })
        })
    })
})

test.afterEach('clean up the database', async ({ request }) => {
    try {
    await request.delete(`${API_URL}/users/me`, {
        headers: {
            Authorization: `Bearer ${user.token}`,
        },
    })
    } catch (error) {
        console.error('Error during database cleanup:', error)
    }
})