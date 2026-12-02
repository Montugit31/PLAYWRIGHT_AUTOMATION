const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    workers: 1,
    reporter: [['html'],['allure-playwright']],

    use: {
        headless: false,
        screenshot:"on",  // to take screenshot of all tests
        video:"on",
        trace:"on",
        //actionTimeout:5000
    }
});