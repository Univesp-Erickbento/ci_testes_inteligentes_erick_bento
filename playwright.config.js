// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  // Executa testes em paralelo
  fullyParallel: true,

  // Evita deixar test.only no CI
  forbidOnly: !!process.env.CI,

  // Retry automático no GitHub Actions
  retries: process.env.CI ? 2 : 0,

  // Usa apenas 1 worker no CI
  workers: process.env.CI ? 1 : undefined,

  // Relatório HTML
  reporter: 'html',

  use: {
    // Tempo máximo por ação
    actionTimeout: 10000,

    // Tempo máximo de carregamento
    navigationTimeout: 30000,

    // Captura trace quando falhar
    trace: 'on-first-retry',

    // Screenshot automática em falha
    screenshot: 'only-on-failure',

    // Vídeo em falha
    video: 'retain-on-failure',
  },

  // Apenas Chromium para evitar erros do WebKit
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});