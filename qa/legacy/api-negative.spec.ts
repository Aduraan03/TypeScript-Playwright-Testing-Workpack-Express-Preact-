import { test, expect, request } from '@playwright/test';

test.describe('API - negatives', () => {
  test('login with wrong password', async ({ baseURL }) => {
    const api = await request.newContext({ baseURL: `${baseURL}/api` });
    const res = await api.post('/login', { data: { email: 'no_user@example.com', password: 'Wrong123!' } });
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });

  test('GET /me without auth returns 401/403', async ({ baseURL }) => {
    const api = await request.newContext({ baseURL: `${baseURL}/api` });
    const me = await api.get('/me');
    expect([401, 403]).toContain(me.status());
  });
});
