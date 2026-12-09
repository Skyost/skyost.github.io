import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4397'

export default defineConfig({
  testDir: './tests',
  use: { baseURL, locale: 'fr-FR' },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4397',
    url: baseURL
  }
})
