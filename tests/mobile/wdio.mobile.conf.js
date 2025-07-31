// WebDriverIO configuration for mobile device testing
exports.config = {
    // Test runner
    runner: 'local',
    
    // Test specs
    specs: [
        './mobile/**/*.spec.js'
    ],
    
    // Mobile device capabilities
    capabilities: [
        // iOS Safari on iPhone
        {
            platformName: 'iOS',
            'appium:deviceName': 'iPhone 14',
            'appium:platformVersion': '16.0',
            'appium:browserName': 'Safari',
            'appium:automationName': 'XCUITest',
            'appium:orientation': 'PORTRAIT'
        },
        // Android Chrome on Pixel
        {
            platformName: 'Android',
            'appium:deviceName': 'Pixel 6',
            'appium:platformVersion': '12.0',
            'appium:browserName': 'Chrome',
            'appium:automationName': 'UiAutomator2',
            'appium:orientation': 'PORTRAIT'
        },
        // iPad Safari (tablet)
        {
            platformName: 'iOS',
            'appium:deviceName': 'iPad Pro (12.9-inch)',
            'appium:platformVersion': '16.0',
            'appium:browserName': 'Safari',
            'appium:automationName': 'XCUITest',
            'appium:orientation': 'LANDSCAPE'
        },
        // Android Tablet
        {
            platformName: 'Android',
            'appium:deviceName': 'Galaxy Tab S8',
            'appium:platformVersion': '12.0',
            'appium:browserName': 'Chrome',
            'appium:automationName': 'UiAutomator2',
            'appium:orientation': 'LANDSCAPE'
        }
    ],
    
    // Appium service
    services: ['appium'],
    appium: {
        command: 'appium',
        args: {
            address: 'localhost',
            port: 4723,
            relaxedSecurity: true
        }
    },
    
    // Test configuration
    logLevel: 'info',
    bail: 0,
    baseUrl: process.env.BASE_URL || 'http://localhost:8080',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    // Framework
    framework: 'mocha',
    reporters: ['spec', 'html-nice'],
    
    // Mocha options
    mochaOpts: {
        ui: 'bdd',
        timeout: 180000 // 3 minutes for mobile tests
    },
    
    // Reporter options
    reporterOptions: {
        htmlNice: {
            outputDir: './test-results/mobile/',
            filename: 'mobile-test-report.html'
        }
    },
    
    // Hooks
    before: function (capabilities, specs) {
        const platform = capabilities.platformName;
        const device = capabilities['appium:deviceName'];
        console.log(`Starting mobile tests on ${platform} ${device}`);
    },
    
    beforeTest: function (test, context) {
        const platform = driver.capabilities.platformName;
        const device = driver.capabilities['appium:deviceName'];
        console.log(`Running test: ${test.title} on ${platform} ${device}`);
    },
    
    afterTest: function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            driver.takeScreenshot();
        }
    }
};