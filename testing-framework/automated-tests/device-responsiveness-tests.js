/**
 * TIP QA Login Button Device Responsiveness Testing Suite
 * Tests green login button across various device sizes and orientations
 */

const { Builder, By, until } = require('selenium-webdriver');

class DeviceResponsivenessTester {
    constructor() {
        this.results = {};
        
        // Device configurations for testing
        this.devices = {
            // Desktop sizes
            'desktop-fhd': { width: 1920, height: 1080, deviceType: 'desktop', name: 'Desktop Full HD' },
            'desktop-standard': { width: 1366, height: 768, deviceType: 'desktop', name: 'Desktop Standard' },
            'desktop-4k': { width: 3840, height: 2160, deviceType: 'desktop', name: 'Desktop 4K' },
            
            // Tablet sizes
            'ipad-portrait': { width: 768, height: 1024, deviceType: 'tablet', name: 'iPad Portrait' },
            'ipad-landscape': { width: 1024, height: 768, deviceType: 'tablet', name: 'iPad Landscape' },
            'ipad-pro-portrait': { width: 1024, height: 1366, deviceType: 'tablet', name: 'iPad Pro Portrait' },
            'ipad-pro-landscape': { width: 1366, height: 1024, deviceType: 'tablet', name: 'iPad Pro Landscape' },
            'android-tablet-portrait': { width: 800, height: 1280, deviceType: 'tablet', name: 'Android Tablet Portrait' },
            'android-tablet-landscape': { width: 1280, height: 800, deviceType: 'tablet', name: 'Android Tablet Landscape' },
            
            // Mobile sizes
            'iphone-se': { width: 375, height: 667, deviceType: 'mobile', name: 'iPhone SE' },
            'iphone-12': { width: 390, height: 844, deviceType: 'mobile', name: 'iPhone 12' },
            'iphone-12-pro-max': { width: 428, height: 926, deviceType: 'mobile', name: 'iPhone 12 Pro Max' },
            'android-small': { width: 360, height: 640, deviceType: 'mobile', name: 'Android Small' },
            'android-medium': { width: 411, height: 731, deviceType: 'mobile', name: 'Android Medium' },
            'android-large': { width: 414, height: 896, deviceType: 'mobile', name: 'Android Large' }
        };
        
        this.loginPages = {
            main: 'http://localhost:8080/TipQAWeb/views/login.html',
            sfe: 'http://localhost:8080/TipQAWeb/views/sfe/login.html', 
            product: 'http://localhost:8080/TipQAWeb/sfe/login.html'
        };
    }

    async testDeviceSize(deviceName, deviceConfig, url, pageName) {
        console.log(`📱 Testing ${deviceConfig.name} (${deviceConfig.width}x${deviceConfig.height}) on ${pageName}...`);
        
        let driver;
        const testResult = {
            device: deviceConfig,
            url: url,
            pageName: pageName,
            buttonVisible: false,
            buttonProperties: {},
            touchTargetSize: {},
            layoutIssues: [],
            usabilityScore: 0,
            screenshots: []
        };
        
        try {
            // Create driver with specific window size
            driver = await new Builder()
                .forBrowser('chrome')
                .build();
                
            await driver.manage().window().setRect({
                width: deviceConfig.width,
                height: deviceConfig.height,
                x: 0,
                y: 0
            });
            
            // Navigate to page
            await driver.get(url);
            await driver.wait(until.titleContains('Login'), 10000);
            
            // Take initial screenshot
            const initialScreenshot = await driver.takeScreenshot();
            testResult.screenshots.push({
                type: 'initial',
                data: initialScreenshot,
                timestamp: new Date().toISOString()
            });
            
            // Find login button
            const loginButton = await this.findLoginButton(driver, pageName);
            
            if (loginButton) {
                testResult.buttonVisible = true;
                
                // Test button properties
                await this.testButtonProperties(driver, loginButton, testResult, deviceConfig);
                
                // Test touch target size
                await this.testTouchTargetSize(driver, loginButton, testResult, deviceConfig);
                
                // Test button positioning
                await this.testButtonPositioning(driver, loginButton, testResult, deviceConfig);
                
                // Test viewport fit
                await this.testViewportFit(driver, loginButton, testResult, deviceConfig);
                
                // Test interaction on touch devices
                if (deviceConfig.deviceType !== 'desktop') {
                    await this.testTouchInteraction(driver, loginButton, testResult);
                }
                
                // Calculate usability score
                testResult.usabilityScore = this.calculateUsabilityScore(testResult);
                
                console.log(`  ✅ Button visible: ${testResult.buttonVisible}`);
                console.log(`  📏 Touch target: ${testResult.touchTargetSize.adequate ? '✅' : '❌'} (${testResult.touchTargetSize.width}x${testResult.touchTargetSize.height}px)`);
                console.log(`  🎯 Usability score: ${testResult.usabilityScore}/10`);
                
            } else {
                console.log(`  ❌ Login button not found`);
                testResult.layoutIssues.push('Login button not found or not visible');
            }
            
        } catch (error) {
            console.error(`❌ Error testing ${deviceName}:`, error.message);
            testResult.error = error.message;
        } finally {
            if (driver) {
                await driver.quit();
            }
        }
        
        return testResult;
    }

    async findLoginButton(driver, pageName) {
        const selectors = {
            main: ['#login', 'button[name="login"]', '.login-button'],
            sfe: ['#login', 'button[name="login"]', '.login-button'],
            product: ['#login', 'a[name="login"]', '.signin-btn']
        };

        for (const selector of selectors[pageName] || selectors.main) {
            try {
                const element = await driver.findElement(By.css(selector));
                if (await element.isDisplayed()) {
                    return element;
                }
            } catch (e) {
                // Continue to next selector
            }
        }
        return null;
    }

    async testButtonProperties(driver, button, testResult, deviceConfig) {
        try {
            // Get computed styles
            const styles = await driver.executeScript(`
                const element = arguments[0];
                const computed = window.getComputedStyle(element);
                return {
                    backgroundColor: computed.backgroundColor,
                    color: computed.color,
                    fontSize: computed.fontSize,
                    padding: computed.padding,
                    margin: computed.margin,
                    borderRadius: computed.borderRadius,
                    width: computed.width,
                    height: computed.height,
                    display: computed.display,
                    position: computed.position
                };
            `, button);
            
            // Get element size and position
            const rect = await button.getRect();
            
            testResult.buttonProperties = {
                ...styles,
                actualWidth: rect.width,
                actualHeight: rect.height,
                x: rect.x,
                y: rect.y
            };
            
            // Check if green color is applied
            const isGreen = this.isGreenColor(styles.backgroundColor) || this.isGreenColor(styles.color);
            testResult.buttonProperties.hasGreenColor = isGreen;
            
            // Check if font size is readable on device
            const fontSize = parseFloat(styles.fontSize);
            const minFontSize = deviceConfig.deviceType === 'mobile' ? 16 : 14;
            testResult.buttonProperties.fontSizeAdequate = fontSize >= minFontSize;
            
            if (!testResult.buttonProperties.fontSizeAdequate) {
                testResult.layoutIssues.push(`Font size ${fontSize}px is too small for ${deviceConfig.deviceType}`);
            }
            
        } catch (error) {
            console.error('Error testing button properties:', error.message);
            testResult.buttonProperties.error = error.message;
        }
    }

    async testTouchTargetSize(driver, button, testResult, deviceConfig) {
        try {
            const rect = await button.getRect();
            
            // WCAG guidelines: minimum 44x44px for touch targets
            const minTouchSize = 44;
            const width = rect.width;
            const height = rect.height;
            
            testResult.touchTargetSize = {
                width: width,
                height: height,
                adequate: width >= minTouchSize && height >= minTouchSize,
                meetsMobileStandard: deviceConfig.deviceType !== 'mobile' || (width >= minTouchSize && height >= minTouchSize),
                tooSmall: width < minTouchSize || height < minTouchSize
            };
            
            if (testResult.touchTargetSize.tooSmall && deviceConfig.deviceType !== 'desktop') {
                testResult.layoutIssues.push(`Touch target too small: ${width}x${height}px (minimum ${minTouchSize}x${minTouchSize}px required)`);
            }
            
        } catch (error) {
            console.error('Error testing touch target size:', error.message);
            testResult.touchTargetSize.error = error.message;
        }
    }

    async testButtonPositioning(driver, button, testResult, deviceConfig) {
        try {
            const rect = await button.getRect();
            const viewport = { width: deviceConfig.width, height: deviceConfig.height };
            
            // Check if button is within viewport
            const withinViewport = {
                x: rect.x >= 0 && rect.x + rect.width <= viewport.width,
                y: rect.y >= 0 && rect.y + rect.height <= viewport.height,
                fullyVisible: false
            };
            withinViewport.fullyVisible = withinViewport.x && withinViewport.y;
            
            // Check positioning relative to viewport
            const position = {
                leftPercent: (rect.x / viewport.width) * 100,
                topPercent: (rect.y / viewport.height) * 100,
                rightPercent: ((rect.x + rect.width) / viewport.width) * 100,
                bottomPercent: ((rect.y + rect.height) / viewport.height) * 100
            };
            
            // Check if button is easily accessible
            const accessibility = {
                notTooCloseToEdge: rect.x > 10 && (viewport.width - rect.x - rect.width) > 10,
                notTooHighUp: rect.y > viewport.height * 0.1, // Not in top 10%
                notTooLowDown: rect.y < viewport.height * 0.9, // Not in bottom 10%
                centerAccessible: position.leftPercent > 10 && position.rightPercent < 90
            };
            
            testResult.buttonPositioning = {
                rect: rect,
                viewport: viewport,
                withinViewport: withinViewport,
                position: position,
                accessibility: accessibility
            };
            
            if (!withinViewport.fullyVisible) {
                testResult.layoutIssues.push('Button is not fully visible within viewport');
            }
            
            if (!accessibility.centerAccessible) {
                testResult.layoutIssues.push('Button may be difficult to reach (too close to edge)');
            }
            
        } catch (error) {
            console.error('Error testing button positioning:', error.message);
            testResult.buttonPositioning = { error: error.message };
        }
    }

    async testViewportFit(driver, button, testResult, deviceConfig) {
        try {
            // Scroll to button to ensure it's accessible
            await driver.executeScript('arguments[0].scrollIntoView({behavior: "smooth", block: "center"});', button);
            await driver.sleep(1000);
            
            // Check if scrolling was needed
            const scrollPosition = await driver.executeScript('return {x: window.scrollX, y: window.scrollY};');
            
            // Test if form fits in viewport without scrolling
            const formContainer = await this.findFormContainer(driver);
            const formFitsViewport = await this.checkFormFitsViewport(driver, formContainer, deviceConfig);
            
            testResult.viewportFit = {
                scrollNeeded: scrollPosition.y > 0 || scrollPosition.x > 0,
                scrollPosition: scrollPosition,
                formFitsViewport: formFitsViewport,
                deviceType: deviceConfig.deviceType
            };
            
            if (testResult.viewportFit.scrollNeeded && deviceConfig.deviceType === 'mobile') {
                testResult.layoutIssues.push('Mobile users need to scroll to access login button');
            }
            
        } catch (error) {
            console.error('Error testing viewport fit:', error.message);
            testResult.viewportFit = { error: error.message };
        }
    }

    async findFormContainer(driver) {
        const containerSelectors = ['#loginForm', '.login-container', '.login-wrapper', 'form', '.container'];
        
        for (const selector of containerSelectors) {
            try {
                const element = await driver.findElement(By.css(selector));
                if (await element.isDisplayed()) {
                    return element;
                }
            } catch (e) {
                // Continue to next selector
            }
        }
        return null;
    }

    async checkFormFitsViewport(driver, formElement, deviceConfig) {
        if (!formElement) return false;
        
        try {
            const formRect = await formElement.getRect();
            const viewport = { width: deviceConfig.width, height: deviceConfig.height };
            
            return formRect.width <= viewport.width && formRect.height <= viewport.height;
        } catch (error) {
            return false;
        }
    }

    async testTouchInteraction(driver, button, testResult) {
        try {
            // Simulate touch events
            const touchTest = {
                tapResponsive: false,
                doubleTapPrevented: false,
                touchFeedback: false
            };
            
            // Test tap responsiveness
            const beforeClick = Date.now();
            await button.click();
            const clickDuration = Date.now() - beforeClick;
            
            touchTest.tapResponsive = clickDuration < 100; // Should respond within 100ms
            
            // Check for visual feedback (loading state, etc.)
            await driver.sleep(500);
            const hasLoadingIndicator = await driver.findElements(By.css('.loading, .spinner, #loader')).then(els => els.length > 0);
            touchTest.touchFeedback = hasLoadingIndicator;
            
            testResult.touchInteraction = touchTest;
            
        } catch (error) {
            console.error('Error testing touch interaction:', error.message);
            testResult.touchInteraction = { error: error.message };
        }
    }

    calculateUsabilityScore(testResult) {
        let score = 10;
        
        // Deduct points for issues
        if (!testResult.buttonVisible) score -= 5;
        if (!testResult.touchTargetSize.adequate) score -= 2;
        if (!testResult.buttonProperties.fontSizeAdequate) score -= 1;
        if (!testResult.buttonPositioning?.withinViewport?.fullyVisible) score -= 2;
        if (testResult.viewportFit?.scrollNeeded) score -= 1;
        if (!testResult.buttonProperties?.hasGreenColor) score -= 1;
        
        // Deduct for layout issues
        score -= testResult.layoutIssues.length * 0.5;
        
        return Math.max(0, Math.round(score * 10) / 10);
    }

    isGreenColor(colorString) {
        if (!colorString) return false;
        
        const greenPatterns = [
            /#[0-9a-f]*[4-9a-f][0-9a-f]/i,
            /green/i,
            /#28a745/i,
            /#22c55e/i,
            /#16a34a/i
        ];
        
        const rgbMatch = colorString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (rgbMatch) {
            const [, r, g, b] = rgbMatch.map(Number);
            return g > r && g > b && g > 100;
        }
        
        return greenPatterns.some(pattern => pattern.test(colorString));
    }

    async runDeviceTests() {
        console.log('📱 Starting device responsiveness testing...\n');
        
        for (const [deviceName, deviceConfig] of Object.entries(this.devices)) {
            this.results[deviceName] = {};
            
            for (const [pageName, url] of Object.entries(this.loginPages)) {
                const result = await this.testDeviceSize(deviceName, deviceConfig, url, pageName);
                this.results[deviceName][pageName] = result;
            }
        }
        
        const report = this.generateDeviceReport();
        
        console.log('\n📊 Device Testing Complete!');
        console.log(`✅ Desktop Compatible: ${report.summary.desktop.compatible}/${report.summary.desktop.total}`);
        console.log(`✅ Tablet Compatible: ${report.summary.tablet.compatible}/${report.summary.tablet.total}`);
        console.log(`✅ Mobile Compatible: ${report.summary.mobile.compatible}/${report.summary.mobile.total}`);
        
        return report;
    }

    generateDeviceReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                desktop: { total: 0, compatible: 0, issues: [] },
                tablet: { total: 0, compatible: 0, issues: [] },
                mobile: { total: 0, compatible: 0, issues: [] }
            },
            deviceResults: this.results,
            recommendations: []
        };
        
        // Analyze results by device type
        for (const [deviceName, deviceResults] of Object.entries(this.results)) {
            const device = this.devices[deviceName];
            const deviceType = device.deviceType;
            
            report.summary[deviceType].total++;
            
            let isCompatible = true;
            const deviceIssues = [];
            
            for (const [pageName, pageResult] of Object.entries(deviceResults)) {
                if (!pageResult.buttonVisible || pageResult.usabilityScore < 7) {
                    isCompatible = false;
                    deviceIssues.push(...pageResult.layoutIssues);
                }
            }
            
            if (isCompatible) {
                report.summary[deviceType].compatible++;
            } else {
                report.summary[deviceType].issues.push({
                    device: device.name,
                    issues: deviceIssues
                });
            }
        }
        
        // Generate recommendations
        this.generateDeviceRecommendations(report);
        
        return report;
    }

    generateDeviceRecommendations(report) {
        const recs = report.recommendations;
        
        // Check for common issues across device types
        const allIssues = [
            ...report.summary.desktop.issues,
            ...report.summary.tablet.issues,
            ...report.summary.mobile.issues
        ].flatMap(item => item.issues);
        
        const issueFrequency = {};
        allIssues.forEach(issue => {
            issueFrequency[issue] = (issueFrequency[issue] || 0) + 1;
        });
        
        // Most common issues become high priority recommendations
        Object.entries(issueFrequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .forEach(([issue, count]) => {
                recs.push({
                    category: 'Device Compatibility',
                    priority: count >= 3 ? 'High' : 'Medium',
                    issue: issue,
                    affectedDevices: count,
                    recommendation: this.getRecommendationForIssue(issue)
                });
            });
        
        // Mobile-specific recommendations
        if (report.summary.mobile.compatible < report.summary.mobile.total * 0.8) {
            recs.push({
                category: 'Mobile Optimization',
                priority: 'High',
                recommendation: 'Implement mobile-first responsive design for login buttons'
            });
        }
        
        // Touch target recommendations
        const touchIssues = allIssues.filter(issue => issue.includes('Touch target'));
        if (touchIssues.length > 0) {
            recs.push({
                category: 'Touch Accessibility',
                priority: 'High',
                recommendation: 'Increase button size to minimum 44x44px for touch devices'
            });
        }
    }

    getRecommendationForIssue(issue) {
        const recommendations = {
            'Login button not found or not visible': 'Ensure login button has consistent selectors and is always visible',
            'Font size too small': 'Increase font size to minimum 16px on mobile, 14px on desktop',
            'Touch target too small': 'Increase button padding to meet 44x44px minimum touch target',
            'Button is not fully visible within viewport': 'Adjust button positioning and form layout',
            'Mobile users need to scroll to access login button': 'Optimize form height and positioning for mobile viewports',
            'Button may be difficult to reach': 'Center button horizontally and ensure adequate spacing'
        };
        
        return recommendations[issue] || 'Review and optimize button implementation for this issue';
    }
}

// Export for use in other modules
module.exports = DeviceResponsivenessTester;

// Run tests if called directly
if (require.main === module) {
    const tester = new DeviceResponsivenessTester();
    tester.runDeviceTests().then(report => {
        console.log('\n📱 Device Responsiveness Report:');
        console.log(JSON.stringify(report, null, 2));
    }).catch(error => {
        console.error('❌ Device testing failed:', error);
    });
}