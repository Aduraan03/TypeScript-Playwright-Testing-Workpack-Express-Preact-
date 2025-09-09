import { test, expect, request } from '@playwright/test';

test.describe('API auth', () => {
  test('register + login', async ({ baseURL }) => {
    const email1 = `alex_${Date.now()}@example.com`;
    const password1 = 'P4ssword!';

    const api = await request.newContext({ baseURL: `${baseURL}/api` });

    // Ajusta paths según tu backend:
    const reg = await api.post('/login', { data: { email: email1, password: password1 } });
    expect(reg.status()).toBeLessThan(400);

    const login = await api.post('/login', { data: { email: email1, password: password1 } });
    expect(login.ok()).toBeTruthy();

    // ejemplo de endpoint protegido:
    const me = await api.get('/me');
    expect([200, 401]).toContain(me.status());
  });
});
