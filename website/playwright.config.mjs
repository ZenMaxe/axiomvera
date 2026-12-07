import { defineConfig, devices } from '@playwright/test';

const cached = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const chromium = cached ? { launchOptions:{executablePath:cached} } : {};
export default defineConfig({
  testDir:'./tests', testMatch:'**/*.spec.mjs', workers:1,
  timeout:30000, reporter:'list',
  use:{baseURL:'http://127.0.0.1:4328/axiomvera/', trace:'retain-on-failure'},
  projects:[
    {name:'desktop',use:{...devices['Desktop Chrome'], viewport:{width:1440,height:900},colorScheme:'dark',...chromium}},
    {name:'mobile',use:{...devices['Pixel 7'],colorScheme:'light',reducedMotion:'reduce',...chromium}},
    ...(process.env.PLAYWRIGHT_WEBKIT ? [{name:'webkit',use:{...devices['Desktop Safari'],colorScheme:'light'}}] : []),
  ],
  webServer:{command:'npm run preview -- --host 127.0.0.1 --port 4328',url:'http://127.0.0.1:4328/axiomvera/',reuseExistingServer:false},
});
