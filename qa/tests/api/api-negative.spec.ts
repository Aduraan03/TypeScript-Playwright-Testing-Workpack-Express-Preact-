import { test, expect } from '@playwright/test';

test.describe('API - negatives', () => {
  test('login with wrong password', async ({ request }) => {
    const res = await request.post('/api/login', {
      data: { email: 'no_user@example.com', password: 'Wrong123!' },
    });
    const status = res.status();
    const body   = await res.text();
    // Adjunta cuerpo para debug si falla
    await test.info().attach('login-resp.txt', { body, contentType: 'text/plain' });

    expect([400, 401, 403, 404]).toContain(status);
  });

  test('GET /me without auth returns 401/403', async ({ request }) => {
    const me = await request.get('/api/me');
    expect([401, 403, 404]).toContain(me.status());
  });
});

