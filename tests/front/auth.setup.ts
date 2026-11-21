import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');
const BASE_URL = 'https://thinking-tester-contact-list.herokuapp.com';

setup('authenticate via API', async ({ request, context }) => {
    const response = await request.post(`${BASE_URL}/users/login`, {
        data: {
            email: process.env.TEST_EMAIL || 'teste99@fake.com',
            password: process.env.TEST_PASSWORD || '1234567',
        },
    });
    expect(response.ok()).toBeTruthy();
    const { token } = await response.json();

    // Inject the JWT into the browser context cookie that the web app expects
    await context.addCookies([
        {
            name: 'token',
            value: token,
            domain: 'thinking-tester-contact-list.herokuapp.com',
            path: '/',
        },
    ]);

    // Save storage state (cookies + localStorage) to disk
    await context.storageState({ path: authFile });
});