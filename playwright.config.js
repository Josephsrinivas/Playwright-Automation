// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';   //database enviroment path
import path from 'path';      //libreary
//import { json } from 'stream/consumers';
dotenv.config({ path: path.resolve(__dirname, 'qa.env') });          //// Access Enviroment path

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
 
   timeout : 12 * 10000,          /// 2 min Single Test Case Timeout for Single Page 
   globalTimeout : 6 * 10000,  // 6 * 10000 -- 1 min applied Multiple Test Case in Entire Page, 6 * 6 * 1000 -- 36s

   expect:{
         timeout : 10 * 1000      /// Assertion Timeout -- 5s Default now I give 10s
   },
 
  testDir: './tests',

  /* Run tests in files in parallel */
  
  fullyParallel: true,     //// based on CPU count, executed parallely in order , true means executed in randomly.
  //fullyParallel: false, 

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
 
  retries: 2 ,    ////  retry count of the fail test.,it run 3times bcoz 1main_executeFail + 2retry_fail = 3 

  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,
  
  workers : 5 ,   //// test case open in 5 broswer run parallely, workers count can increase here

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  
  //reporter: [['json', {outputFile : "JsonReporter.json"}] , ['junit', {outputFile : 'JunitReporter.xml'} ]],
   reporter: [['html' , {open: 'never'}], ['allure-playwright']], /// never run html only allure run 

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  
  use: {           // Use: Global Option for All Test

    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry' ,    // Given API response also..
    screenshot : 'on' ,
    video : 'on' ,
    actionTimeout : 5 * 1000 ,    // timeout wait for Actions- click,fill,check     ///
    headless: false               // GUI Opened
    
  },

  /* Configure projects for major browsers */
  projects: [                                                         ///
    {
      name: 'chromium',
      
      use: { 
        ...devices['iPhone 13'],                   /// Here changed, fixed device to run any code in below (tests/ folder) files
        baseURL : 'https://www.demoblaze.com/',
        headless : false 
      },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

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

