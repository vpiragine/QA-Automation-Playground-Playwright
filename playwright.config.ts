/// <reference types="node" />

import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({ 
  expect: {
    timeout: 10000, // Ahora todas las aserciones expect() esperarán hasta 10s por defecto
  },
  testDir: './tests',
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: process.env.CI ? [['github'], ['html']] : 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    trace: 'retain-on-failure', // antes: 'on-first-retry'
    screenshot: 'only-on-failure', // nuevo
    video: 'retain-on-failure', // nuevo
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL no se usa en este proyecto: se prueban varios sitios
    // (SauceDemo, the-internet, demoqa) y baseURL admite una sola URL.
    // Las URLs de cada sitio están en config/urls.ts.
    // baseURL: 'https://www.saucedemo.com',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      timeout: 60000,
      testIgnore: /api\.spec\.ts/,
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      timeout: 60000,
      testIgnore: /api\.spec\.ts/,
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      timeout: 60000,
      testIgnore: /api\.spec\.ts/,
    },

    /* Test against mobile viewports. */
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      timeout: 60000,
      // comportamiento responsive: solo se corren en los proyectos desktop
      testIgnore: [/com\.herokuapp\.tests\//, /com\.demoqa\.tests\//,/api\.spec\.ts/],
    },
    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 12'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      timeout: 60000,
      // comportamiento responsive: solo se corren en los proyectos desktop
      testIgnore: [/com\.herokuapp\.tests\//, /com\.demoqa\.tests\//,/api\.spec\.ts/],
    },

    {
      // Tests de API: no necesitan navegador, corren una sola vez.
      name: 'api',
      testMatch: /api\.spec\.ts/,
    },
    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
