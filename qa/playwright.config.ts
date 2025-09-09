// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',              // asegúrate que existe qa/tests
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [['list'], ['html', { outputFolder: 'report' }]],

  // ⚠️ NO pongas un testMatch global que limite a tests/api/**
  // Si tienes uno, quítalo o hazlo amplio: testMatch: /.*\.spec\.ts/,

  projects: [
    // === API: baseURL :3000 ===
    {
      name: 'api',
      testMatch: ['tests/api/**/*.spec.ts'],     // tus tests API
      use: { baseURL: 'http://localhost:3000' },
    },

    // === UI: baseURL :8080 ===
    {
      name: 'ui-chromium',
      testMatch: ['tests/ui/**/*.spec.ts'],      // tus tests UI
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:3000',
        trace: 'on-first-retry',
      },
    },
  ],
});
