// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({     /* config is a variable which is holding all information which need to execute the test.*/
  testDir: './tests',   /** This will provide path of test files which need to execute. */
  timeout : 40 * 1000,   /* This will override 40 sec [30 sec is default] [This for all]*/
  expect: {
    timeout: 5000, /* This is for assertion except block */
  },
  reporter: 'html',
 
  use: {
   browserName: 'chromium',
   headless : false,
   screenshot : 'on',
   trace : 'retain-on-failure'//off,on
  },
});
module.exports = config   /* Config is now exported means at project level it can be used.*/

