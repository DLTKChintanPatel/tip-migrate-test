// WebDriverIO configuration for cross-browser testing
const path = require('path');

exports.config = {
    // Test runner configuration
    runner: 'local',
    
    // Specify test files
    specs: [
        './cross-browser/**/*.spec.js'
    ],
    
    // Patterns to exclude
    exclude: [],
    
    // Browser capabilities for cross-browser testing
    capabilities: [
        // Chrome
        {
            maxInstances: 2,
            browserName: 'chrome',
            acceptInsecureCerts: true,
            'goog:chromeOptions': {
                args: [
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--window-size=1920,1080'
                ]
            }
        },
        // Firefox
        {
            maxInstances: 2,
            browserName: 'firefox',
            acceptInsecureCerts: true,
            'moz:firefoxOptions': {
                args: [
                    '--width=1920',
                    '--height=1080'
                ]
            }
        },
        // Edge
        {
            maxInstances: 2,
            browserName: 'MicrosoftEdge',
            acceptInsecureCerts: true,
            'ms:edgeOptions': {
                args: [
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                    '--window-size=1920,1080'
                ]
            }
        },
        // Safari (macOS only)
        {
            maxInstances: 1,
            browserName: 'safari',
            acceptInsecureCerts: true,
            'safari:platformName': 'macOS'
        }
    ],
    
    // Test configuration
    logLevel: 'info',
    bail: 0,
    baseUrl: process.env.BASE_URL || 'http://localhost:8080',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    // Services
    services: [
        'chromedriver',
        'geckodriver',
        'edgedriver',
        'safaridriver'
    ],
    
    // Framework
    framework: 'mocha',
    reporters: ['spec', 'html-nice'],
    
    // Mocha options
    mochaOpts: {
        ui: 'bdd',
        timeout: 120000,
        require: ['@babel/register']
    },
    
    // Reporter options
    reporterOptions: {
        htmlNice: {
            outputDir: './test-results/cross-browser/',
            filename: 'cross-browser-report.html'
        }
    },
    
    // Hooks
    before: function (capabilities, specs) {
        console.log(`Starting cross-browser tests on ${capabilities.browserName}`);
    },
    
    beforeTest: function (test, context) {
        console.log(`Running test: ${test.title} on ${browser.capabilities.browserName}`);
    },
    
    afterTest: function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            browser.takeScreenshot();
        }
    },
    
    after: function (result, capabilities, specs) {
        console.log(`Completed tests on ${capabilities.browserName}`);
    }
};