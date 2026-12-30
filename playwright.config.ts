import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  timeout: 30_000,
  webServer: {
    command: 'npm run build && npm run dev',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env['CI'],
  },
  use: {
    baseURL: 'http://localhost:4173',
    // The live ECB rates would change the results: tests that need them mock them
    launchOptions: { args: ['--host-resolver-rules=MAP data-api.ecb.europa.eu ~NOTFOUND'] },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
