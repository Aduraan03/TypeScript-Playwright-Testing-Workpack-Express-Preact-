import { test, expect } from '@playwright/test';
import { newApi, register, login } from '../helpers/api';

test.describe('API auth', () => {
  test('register + login', async ({ baseURL }) => {
    const email = `alex_${Date.now()}@example.com`;
    const password = 'P4ssword!';

    const api = await newApi(`${baseURL}/api`);
    await register(api, email, password);
    const resLogin = await login(api, email, password);
    expect(resLogin.ok()).toBeTruthy();
  });
});
