/**
 * TIP QA Login Button Accessibility Testing Suite
 * Tests WCAG compliance and accessibility features for green login buttons
 */

const { Builder, By, until } = require('selenium-webdriver');
const AxeBuilder = require('@axe-core/webdriverjs');

class AccessibilityTester {
    constructor() {
        this.results = {
            colorContrast: {},
            wcagCompliance: {},
            colorBlindness: {},
            keyboardNavigation: {},
            screenReader: {}
        };
        
        this.greenColorVariants = {
            'bootstrap-success': '#28a745',
            'modern-green': '#22c55e',
            'accessible-green': '#16a34a',
            'emerald-600': '#059669',
            'green-600': '#16a34a'
        };
        
        this.backgroundColors = {
            'white': '#ffffff',
            'light-gray': '#f8f9fa',
            'dark-blue': '#001930' // Current TIP background
        };
    }

    async testColorContrast() {
        console.log('🎨 Testing color contrast ratios...\n');
        
        for (const [greenName, greenColor] of Object.entries(this.greenColorVariants)) {
            for (const [bgName, bgColor] of Object.entries(this.backgroundColors)) {
                const contrastRatio = this.calculateWCAGContrast(greenColor, bgColor);
                const testKey = `${greenName}_on_${bgName}`;
                
                this.results.colorContrast[testKey] = {
                    foreground: greenColor,
                    background: bgColor,
                    contrastRatio: contrastRatio,
                    wcagAA: contrastRatio >= 4.5,
                    wcagAAA: contrastRatio >= 7.0,
                    wcagAALarge: contrastRatio >= 3.0
                };
                
                console.log(`${testKey}: ${contrastRatio.toFixed(2)}:1 ${this.getComplianceStatus(contrastRatio)}`);
            }
        }
    }

    calculateWCAGContrast(color1, color2) {
        const rgb1 = this.hexToRgb(color1);
        const rgb2 = this.hexToRgb(color2);
        
        const lum1 = this.getLuminance(rgb1);
        const lum2 = this.getLuminance(rgb2);
        
        const lighter = Math.max(lum1, lum2);
        const darker = Math.min(lum1, lum2);
        
        return (lighter + 0.05) / (darker + 0.05);
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    getLuminance(rgb) {
        const { r, g, b } = rgb;
        const [rs, gs, bs] = [r, g, b].map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    }

    getComplianceStatus(ratio) {
        if (ratio >= 7.0) return '✅ WCAG AAA';
        if (ratio >= 4.5) return '✅ WCAG AA';
        if (ratio >= 3.0) return '⚠️ Large text only';
        return '❌ Non-compliant';
    }

    async testColorBlindnessSimulation() {
        console.log('\n🌈 Testing color blindness accessibility...\n');
        
        const colorBlindnessFilters = {
            protanopia: 'protanopia (red-blind)',
            deuteranopia: 'deuteranopia (green-blind)', 
            tritanopia: 'tritanopia (blue-blind)',
            achromatopsia: 'achromatopsia (no color)'
        };
        
        for (const [greenName, greenColor] of Object.entries(this.greenColorVariants)) {
            console.log(`Testing ${greenName} (${greenColor}):`);
            
            this.results.colorBlindness[greenName] = {};
            
            for (const [condition, description] of Object.entries(colorBlindnessFilters)) {
                const simulatedColor = this.simulateColorBlindness(greenColor, condition);
                const distinguishability = this.assessDistinguishability(greenColor, simulatedColor);
                
                this.results.colorBlindness[greenName][condition] = {
                    originalColor: greenColor,
                    simulatedColor: simulatedColor,
                    distinguishable: distinguishability.score > 0.7,
                    score: distinguishability.score,
                    description: description
                };
                
                const status = distinguishability.score > 0.7 ? '✅' : '❌';
                console.log(`  ${description}: ${status} (${(distinguishability.score * 100).toFixed(0)}%)`);
            }
        }
    }

    simulateColorBlindness(hexColor, condition) {
        const rgb = this.hexToRgb(hexColor);
        if (!rgb) return hexColor;
        
        let { r, g, b } = rgb;
        
        // Simplified color blindness simulation matrices
        switch (condition) {
            case 'protanopia': // Red-blind
                r = 0.567 * r + 0.433 * g;
                g = 0.558 * r + 0.442 * g;
                b = 0.242 * g + 0.758 * b;
                break;
            case 'deuteranopia': // Green-blind  
                r = 0.625 * r + 0.375 * g;
                g = 0.7 * r + 0.3 * g;
                b = 0.3 * g + 0.7 * b;
                break;
            case 'tritanopia': // Blue-blind
                r = 0.95 * r + 0.05 * g;
                g = 0.433 * g + 0.567 * b;
                b = 0.475 * g + 0.525 * b;
                break;
            case 'achromatopsia': // No color
                const gray = 0.299 * r + 0.587 * g + 0.114 * b;
                r = g = b = gray;
                break;
        }
        
        // Clamp values
        r = Math.round(Math.max(0, Math.min(255, r)));
        g = Math.round(Math.max(0, Math.min(255, g)));
        b = Math.round(Math.max(0, Math.min(255, b)));
        
        return `rgb(${r}, ${g}, ${b})`;
    }

    assessDistinguishability(originalColor, simulatedColor) {
        const orig = this.hexToRgb(originalColor);
        const sim = this.parseRgb(simulatedColor);
        
        if (!orig || !sim) return { score: 0 };
        
        // Calculate perceptual difference
        const deltaR = orig.r - sim.r;
        const deltaG = orig.g - sim.g;
        const deltaB = orig.b - sim.b;
        
        const distance = Math.sqrt(deltaR * deltaR + deltaG * deltaG + deltaB * deltaB);
        const maxDistance = Math.sqrt(3 * 255 * 255);
        
        return {
            score: distance / maxDistance,
            distance: distance
        };
    }

    parseRgb(rgbString) {
        const match = rgbString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        return match ? {
            r: parseInt(match[1], 10),
            g: parseInt(match[2], 10),
            b: parseInt(match[3], 10)
        } : null;
    }

    async testWithAxe(url) {
        console.log(`\n♿ Running axe-core accessibility tests on ${url}...\n`);
        
        let driver;
        try {
            driver = await new Builder().forBrowser('chrome').build();
            await driver.get(url);
            
            // Wait for page to load
            await driver.wait(until.titleContains('Login'), 10000);
            
            // Run axe-core tests
            const results = await new AxeBuilder(driver)
                .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
                .analyze();
            
            this.results.wcagCompliance[url] = {
                violations: results.violations.length,
                passes: results.passes.length,
                incomplete: results.incomplete.length,
                inapplicable: results.inapplicable.length,
                details: results.violations.map(violation => ({
                    id: violation.id,
                    impact: violation.impact,
                    description: violation.description,
                    help: violation.help,
                    helpUrl: violation.helpUrl,
                    nodes: violation.nodes.length
                }))
            };
            
            console.log(`✅ Passes: ${results.passes.length}`);
            console.log(`❌ Violations: ${results.violations.length}`);
            console.log(`⚠️ Incomplete: ${results.incomplete.length}`);
            
            if (results.violations.length > 0) {
                console.log('\n🔍 Violations found:');
                results.violations.forEach((violation, index) => {
                    console.log(`  ${index + 1}. ${violation.id} (${violation.impact})`);
                    console.log(`     ${violation.description}`);
                    console.log(`     Help: ${violation.helpUrl}`);
                });
            }
            
        } catch (error) {
            console.error('❌ Error running axe tests:', error.message);
            this.results.wcagCompliance[url] = { error: error.message };
        } finally {
            if (driver) {
                await driver.quit();
            }
        }
    }

    async testKeyboardNavigation(url) {
        console.log(`\n⌨️ Testing keyboard navigation on ${url}...\n`);
        
        let driver;
        try {
            driver = await new Builder().forBrowser('chrome').build();
            await driver.get(url);
            
            const navResults = {
                url: url,
                tabOrder: [],
                loginButtonReachable: false,
                enterKeyWorks: false,
                focusVisible: false
            };
            
            // Test tab navigation
            const body = await driver.findElement(By.css('body'));
            await body.click(); // Focus on page
            
            for (let i = 0; i < 10; i++) {
                await body.sendKeys('\uE004'); // TAB key
                await driver.sleep(200);
                
                try {
                    const activeElement = await driver.switchTo().activeElement();
                    const tagName = await activeElement.getTagName();
                    const id = await activeElement.getAttribute('id');
                    const className = await activeElement.getAttribute('class');
                    
                    const elementInfo = {
                        step: i + 1,
                        tagName: tagName,
                        id: id,
                        className: className
                    };
                    
                    navResults.tabOrder.push(elementInfo);
                    
                    // Check if this is the login button
                    if ((id && id.includes('login')) || 
                        (className && (className.includes('login-button') || className.includes('signin-btn')))) {
                        navResults.loginButtonReachable = true;
                        
                        // Test focus visibility
                        const outline = await driver.executeScript(
                            "return window.getComputedStyle(arguments[0]).outline;", activeElement
                        );
                        const boxShadow = await driver.executeScript(
                            "return window.getComputedStyle(arguments[0]).boxShadow;", activeElement
                        );
                        
                        navResults.focusVisible = outline !== 'none' || boxShadow !== 'none';
                        
                        // Test Enter key
                        await activeElement.sendKeys('\uE007'); // ENTER key
                        await driver.sleep(1000);
                        
                        // Check if form validation or submission occurred
                        const currentUrl = await driver.getCurrentUrl();
                        const errorElements = await driver.findElements(By.css('.error, #login_error'));
                        
                        navResults.enterKeyWorks = currentUrl !== url || errorElements.length > 0;
                        
                        break;
                    }
                } catch (e) {
                    // Continue if element is not accessible
                }
            }
            
            this.results.keyboardNavigation[url] = navResults;
            
            console.log(`Tab order tested: ${navResults.tabOrder.length} elements`);
            console.log(`Login button reachable: ${navResults.loginButtonReachable ? '✅' : '❌'}`);
            console.log(`Focus visible: ${navResults.focusVisible ? '✅' : '❌'}`);
            console.log(`Enter key works: ${navResults.enterKeyWorks ? '✅' : '❌'}`);
            
        } catch (error) {
            console.error('❌ Error testing keyboard navigation:', error.message);
            this.results.keyboardNavigation[url] = { error: error.message };
        } finally {
            if (driver) {
                await driver.quit();
            }
        }
    }

    generateAccessibilityReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                colorContrastTests: Object.keys(this.results.colorContrast).length,
                wcagAACompliant: 0,
                wcagAAACompliant: 0,
                colorBlindAccessible: 0,
                keyboardAccessible: 0
            },
            recommendations: [],
            results: this.results
        };
        
        // Analyze color contrast results
        Object.values(this.results.colorContrast).forEach(test => {
            if (test.wcagAA) report.summary.wcagAACompliant++;
            if (test.wcagAAA) report.summary.wcagAAACompliant++;
        });
        
        // Analyze color blindness results
        Object.values(this.results.colorBlindness).forEach(greenVariant => {
            const allAccessible = Object.values(greenVariant).every(test => test.distinguishable);
            if (allAccessible) report.summary.colorBlindAccessible++;
        });
        
        // Analyze keyboard navigation
        Object.values(this.results.keyboardNavigation).forEach(nav => {
            if (nav.loginButtonReachable && nav.enterKeyWorks && nav.focusVisible) {
                report.summary.keyboardAccessible++;
            }
        });
        
        // Generate recommendations
        this.generateRecommendations(report);
        
        return report;
    }

    generateRecommendations(report) {
        const recs = report.recommendations;
        
        // Color contrast recommendations
        const bestContrast = Object.entries(this.results.colorContrast)
            .filter(([_, test]) => test.wcagAAA)
            .sort((a, b) => b[1].contrastRatio - a[1].contrastRatio);
            
        if (bestContrast.length > 0) {
            recs.push({
                category: 'Color Contrast',
                priority: 'High',
                recommendation: `Use ${bestContrast[0][1].foreground} for optimal contrast ratio of ${bestContrast[0][1].contrastRatio.toFixed(2)}:1`
            });
        }
        
        // Color blindness recommendations
        const colorBlindFriendly = Object.entries(this.results.colorBlindness)
            .filter(([_, tests]) => Object.values(tests).every(test => test.distinguishable))
            .map(([name, _]) => name);
            
        if (colorBlindFriendly.length > 0) {
            recs.push({
                category: 'Color Blindness',
                priority: 'Medium',
                recommendation: `Colors ${colorBlindFriendly.join(', ')} are accessible to color-blind users`
            });
        }
        
        // Keyboard navigation recommendations
        const keyboardIssues = Object.values(this.results.keyboardNavigation)
            .filter(nav => !nav.focusVisible || !nav.loginButtonReachable);
            
        if (keyboardIssues.length > 0) {
            recs.push({
                category: 'Keyboard Navigation',
                priority: 'High',
                recommendation: 'Improve focus indicators and ensure login button is reachable via keyboard'
            });
        }
    }

    async runFullAccessibilityTest() {
        console.log('🚀 Starting comprehensive accessibility testing...\n');
        
        // Test color contrast
        await this.testColorContrast();
        
        // Test color blindness
        await this.testColorBlindnessSimulation();
        
        // Test pages with axe-core and keyboard navigation
        const urls = [
            'http://localhost:8080/TipQAWeb/views/login.html',
            'http://localhost:8080/TipQAWeb/views/sfe/login.html',
            'http://localhost:8080/TipQAWeb/sfe/login.html'
        ];
        
        for (const url of urls) {
            await this.testWithAxe(url);
            await this.testKeyboardNavigation(url);
        }
        
        const report = this.generateAccessibilityReport();
        
        console.log('\n📄 Accessibility Test Report Generated');
        console.log(`✅ WCAG AA Compliant Colors: ${report.summary.wcagAACompliant}`);
        console.log(`✅ WCAG AAA Compliant Colors: ${report.summary.wcagAAACompliant}`);
        console.log(`✅ Color Blind Accessible: ${report.summary.colorBlindAccessible}`);
        console.log(`✅ Keyboard Accessible: ${report.summary.keyboardAccessible}`);
        
        return report;
    }
}

// Export for use in other modules
module.exports = AccessibilityTester;

// Run tests if called directly
if (require.main === module) {
    const tester = new AccessibilityTester();
    tester.runFullAccessibilityTest().then(report => {
        console.log('\n📊 Full Accessibility Report:');
        console.log(JSON.stringify(report, null, 2));
    }).catch(error => {
        console.error('❌ Accessibility testing failed:', error);
    });
}