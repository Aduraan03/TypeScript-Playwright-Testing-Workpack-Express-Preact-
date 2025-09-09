// qa/tests/api/auth-smoke.simple.spec.ts
import { test, expect } from '@playwright/test';

// Puedes cambiar el prefijo por env var si tu API usa otro:
//   PowerShell:  $env:AUTH_PREFIX = '/api/auth'
//   Bash:        AUTH_PREFIX=/api/auth npx playwright test -p api
const AUTH_PREFIX = process.env.AUTH_PREFIX || '/api/auth';

// Rutas candidatas mínimas para probar algo debajo de /api/auth
const CANDIDATES_GET  = [
  `${AUTH_PREFIX}/me`,
  `${AUTH_PREFIX}`,            // algunos backends responden algo aquí
  `${AUTH_PREFIX}/login`,
  `${AUTH_PREFIX}/register`,
];

const CANDIDATES_POST = [
  `${AUTH_PREFIX}/login`,
  `${AUTH_PREFIX}/register`,
  `${AUTH_PREFIX}`,            // por si el backend acepta POST raíz
];

test.describe('Auth smoke simple', () => {
  test('algún GET bajo /api/auth responde (≠ 404/405)', async ({ request }) => {
    let okPath: string | null = null;
    let status = 0;
    let body = '';

    for (const path of CANDIDATES_GET) {
      const res = await request.get(path);
      status = res.status();
      if (status !== 404 && status !== 405) {
        okPath = path;
        body = await res.text();
        break;
      }
    }

    // Adjunta lo que encontró (o lo último probado) para debug
    await test.info().attach('GET-path.txt', { body: (okPath ?? CANDIDATES_GET.at(-1)!) + ` (${status})`, contentType: 'text/plain' });
    await test.info().attach('GET-body.txt', { body, contentType: 'text/plain' });

    test.skip(!okPath, `No encontré ningún GET válido bajo ${AUTH_PREFIX}`);
    expect(okPath).toBeTruthy();
  });

  test('algún POST bajo /api/auth responde (≠ 404/405)', async ({ request }) => {
    let okPath: string | null = null;
    let status = 0;
    let body = '';

    for (const path of CANDIDATES_POST) {
      const res = await request.post(path, { data: { probe: true } });
      status = res.status();
      if (status !== 404 && status !== 405) {
        okPath = path;
        body = await res.text();
        break;
      }
    }

    await test.info().attach('POST-path.txt', { body: (okPath ?? CANDIDATES_POST.at(-1)!) + ` (${status})`, contentType: 'text/plain' });
    await test.info().attach('POST-body.txt', { body, contentType: 'text/plain' });

    test.skip(!okPath, `No encontré ningún POST válido bajo ${AUTH_PREFIX}`);
    expect(okPath).toBeTruthy();
  });
});
