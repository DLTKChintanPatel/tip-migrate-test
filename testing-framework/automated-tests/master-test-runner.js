/**
 * TIP QA Login Button Master Test Runner
 * Orchestrates all testing suites for comprehensive green button validation
 */

const fs = require('fs').promises;
const path = require('path');
const LoginButtonTester = require('./browser-tests');
const AccessibilityTester = require('./accessibility-tests');
const DeviceResponsivenessTester = require('./device-responsiveness-tests');

class MasterTestRunner {
    constructor() {
        this.results = {
            testSuiteResults: {},
            summary: {},
            recommendations: [],
            timestamp: new Date().toISOString()
        };
        
        this.config = {
            outputDir: path.join(__dirname, '../test-results'),
            reportFormat: 'json', // json, html, markdown
            includeScreenshots: true,
            parallel: false // Set to true for faster execution
        };
    }

    async initializeTestRun() {
        console.log('🚀 TIP QA Login Button Testing Suite v1.0');
        console.log('='.repeat(50));
        console.log(`📅 Started: ${new Date().toLocaleString()}`);
        console.log(`📁 Output Directory: ${this.config.outputDir}`);
        console.log('='.repeat(50));
        
        // Ensure output directory exists
        await this.ensureOutputDirectory();
        
        // Log test configuration
        await this.logTestConfiguration();
    }

    async ensureOutputDirectory() {
        try {
            await fs.mkdir(this.config.outputDir, { recursive: true });
            console.log(`✅ Output directory ready: ${this.config.outputDir}`);
        } catch (error) {
            console.error(`❌ Failed to create output directory: ${error.message}`);
            throw error;
        }
    }

    async logTestConfiguration() {
        const config = {
            timestamp: this.results.timestamp,
            testSuites: [
                'Cross-Browser Testing',
                'Accessibility Testing', 
                'Device Responsiveness Testing'
            ],
            targetPages: [
                'Main TIPQA Login',
                'SFE TIPQA Login',
                'Product SFE Login'
            ],
            browsers: ['Chrome', 'Firefox'],
            devices: ['Desktop', 'Tablet', 'Mobile'],
            accessibilityStandards: ['WCAG 2.1 AA', 'WCAG 2.1 AAA'],
            outputFormats: [this.config.reportFormat]
        };
        
        const configPath = path.join(this.config.outputDir, 'test-configuration.json');
        await fs.writeFile(configPath, JSON.stringify(config, null, 2));
        console.log(`📝 Test configuration saved: ${configPath}`);
    }

    async runBrowserTests() {
        console.log('\n🌐 Running Cross-Browser Tests...');
        console.log('-'.repeat(40));
        
        try {
            const browserTester = new LoginButtonTester();
            const results = await browserTester.runAllTests();
            const report = browserTester.generateReport();
            
            this.results.testSuiteResults.browserTests = {
                status: 'completed',
                results: results,
                report: report,
                completedAt: new Date().toISOString()
            };
            
            await this.saveTestResults('browser-tests', report);
            
            console.log(`✅ Browser tests completed`);
            console.log(`   📊 ${report.summary.passedTests}/${report.summary.totalPages} pages passed`);
            
            return report;
            
        } catch (error) {
            console.error(`❌ Browser tests failed: ${error.message}`);
            this.results.testSuiteResults.browserTests = {
                status: 'failed',
                error: error.message,
                failedAt: new Date().toISOString()
            };
            throw error;
        }
    }

    async runAccessibilityTests() {
        console.log('\n♿ Running Accessibility Tests...');
        console.log('-'.repeat(40));
        
        try {
            const accessibilityTester = new AccessibilityTester();
            const report = await accessibilityTester.runFullAccessibilityTest();
            
            this.results.testSuiteResults.accessibilityTests = {
                status: 'completed',
                report: report,
                completedAt: new Date().toISOString()
            };
            
            await this.saveTestResults('accessibility-tests', report);
            
            console.log(`✅ Accessibility tests completed`);
            console.log(`   🎨 ${report.summary.wcagAACompliant} WCAG AA compliant colors`);
            console.log(`   🌈 ${report.summary.colorBlindAccessible} color blind accessible variants`);
            
            return report;
            
        } catch (error) {
            console.error(`❌ Accessibility tests failed: ${error.message}`);
            this.results.testSuiteResults.accessibilityTests = {
                status: 'failed',
                error: error.message,
                failedAt: new Date().toISOString()
            };
            throw error;
        }
    }

    async runDeviceTests() {
        console.log('\n📱 Running Device Responsiveness Tests...');
        console.log('-'.repeat(40));
        
        try {
            const deviceTester = new DeviceResponsivenessTester();
            const report = await deviceTester.runDeviceTests();
            
            this.results.testSuiteResults.deviceTests = {
                status: 'completed',
                report: report,
                completedAt: new Date().toISOString()
            };
            
            await this.saveTestResults('device-tests', report);
            
            console.log(`✅ Device tests completed`);
            console.log(`   💻 ${report.summary.desktop.compatible}/${report.summary.desktop.total} desktop compatible`);
            console.log(`   📱 ${report.summary.mobile.compatible}/${report.summary.mobile.total} mobile compatible`);
            
            return report;
            
        } catch (error) {
            console.error(`❌ Device tests failed: ${error.message}`);
            this.results.testSuiteResults.deviceTests = {
                status: 'failed',
                error: error.message,
                failedAt: new Date().toISOString()
            };
            throw error;
        }
    }

    async saveTestResults(testType, results) {
        const filename = `${testType}-${new Date().toISOString().slice(0, 10)}.json`;
        const filepath = path.join(this.config.outputDir, filename);
        
        await fs.writeFile(filepath, JSON.stringify(results, null, 2));
        console.log(`   💾 Results saved: ${filename}`);
    }

    async generateMasterReport() {
        console.log('\n📊 Generating Master Report...');
        console.log('-'.repeat(40));
        
        // Compile summary statistics
        this.results.summary = await this.compileSummaryStatistics();
        
        // Generate recommendations
        this.results.recommendations = await this.generateRecommendations();
        
        // Generate different report formats
        await this.generateJSONReport();
        if (this.config.reportFormat === 'html') {
            await this.generateHTMLReport();
        }
        await this.generateMarkdownReport();
        
        console.log('✅ Master report generated');
    }

    async compileSummaryStatistics() {
        const summary = {
            overallStatus: 'unknown',
            testSuitesRun: 0,
            testSuitesPassed: 0,
            totalIssuesFound: 0,
            criticalIssues: 0,
            browserCompatibility: {},
            accessibilityCompliance: {},
            deviceCompatibility: {},
            recommendedActions: []
        };
        
        const suites = this.results.testSuiteResults;
        
        // Count test suites
        summary.testSuitesRun = Object.keys(suites).length;
        summary.testSuitesPassed = Object.values(suites)
            .filter(suite => suite.status === 'completed').length;
        
        // Analyze browser tests
        if (suites.browserTests?.status === 'completed') {
            const browserReport = suites.browserTests.report;
            summary.browserCompatibility = {
                totalPages: browserReport.summary.totalPages,
                passedTests: browserReport.summary.passedTests,
                failedTests: browserReport.summary.failedTests,
                successRate: (browserReport.summary.passedTests / browserReport.summary.totalPages * 100).toFixed(1)
            };
        }
        
        // Analyze accessibility tests
        if (suites.accessibilityTests?.status === 'completed') {
            const a11yReport = suites.accessibilityTests.report;
            summary.accessibilityCompliance = {
                wcagAACompliant: a11yReport.summary.wcagAACompliant,
                wcagAAACompliant: a11yReport.summary.wcagAAACompliant,
                colorBlindAccessible: a11yReport.summary.colorBlindAccessible,
                keyboardAccessible: a11yReport.summary.keyboardAccessible
            };
        }
        
        // Analyze device tests
        if (suites.deviceTests?.status === 'completed') {
            const deviceReport = suites.deviceTests.report;
            summary.deviceCompatibility = {
                desktop: deviceReport.summary.desktop,
                tablet: deviceReport.summary.tablet,
                mobile: deviceReport.summary.mobile
            };
        }
        
        // Determine overall status
        if (summary.testSuitesPassed === summary.testSuitesRun) {
            summary.overallStatus = 'passed';
        } else if (summary.testSuitesPassed > 0) {
            summary.overallStatus = 'partial';
        } else {
            summary.overallStatus = 'failed';
        }
        
        return summary;
    }

    async generateRecommendations() {
        const recommendations = [];
        const suites = this.results.testSuiteResults;
        
        // Collect recommendations from each test suite
        if (suites.accessibilityTests?.report?.recommendations) {
            recommendations.push(...suites.accessibilityTests.report.recommendations);
        }
        
        if (suites.deviceTests?.report?.recommendations) {
            recommendations.push(...suites.deviceTests.report.recommendations);
        }
        
        // Add master-level recommendations
        if (this.results.summary.browserCompatibility?.successRate < 80) {
            recommendations.push({
                category: 'Browser Compatibility',
                priority: 'High',
                recommendation: 'Address browser-specific issues to improve compatibility rate'
            });
        }
        
        if (this.results.summary.accessibilityCompliance?.wcagAACompliant < 3) {
            recommendations.push({
                category: 'Accessibility',
                priority: 'High',
                recommendation: 'Improve color contrast to meet WCAG AA standards'
            });
        }
        
        if (this.results.summary.deviceCompatibility?.mobile?.compatible < 
            this.results.summary.deviceCompatibility?.mobile?.total * 0.8) {
            recommendations.push({
                category: 'Mobile Compatibility',
                priority: 'High',
                recommendation: 'Optimize login button for mobile devices'
            });
        }
        
        // Sort by priority
        return recommendations.sort((a, b) => {
            const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
    }

    async generateJSONReport() {
        const jsonPath = path.join(this.config.outputDir, 'master-report.json');
        await fs.writeFile(jsonPath, JSON.stringify(this.results, null, 2));
        console.log(`   📄 JSON report: master-report.json`);
    }

    async generateMarkdownReport() {
        const report = this.generateMarkdownContent();
        const mdPath = path.join(this.config.outputDir, 'test-report.md');
        await fs.writeFile(mdPath, report);
        console.log(`   📄 Markdown report: test-report.md`);
    }

    generateMarkdownContent() {
        const summary = this.results.summary;
        const timestamp = new Date(this.results.timestamp).toLocaleString();
        
        return `# TIP QA Login Button Testing Report

## Executive Summary

**Generated:** ${timestamp}  
**Overall Status:** ${summary.overallStatus?.toUpperCase() || 'UNKNOWN'} ${this.getStatusEmoji(summary.overallStatus)}  
**Test Suites Completed:** ${summary.testSuitesPassed}/${summary.testSuitesRun}

## Test Results Overview

### 🌐 Browser Compatibility
- **Success Rate:** ${summary.browserCompatibility?.successRate || 'N/A'}%
- **Pages Tested:** ${summary.browserCompatibility?.totalPages || 0}
- **Passed:** ${summary.browserCompatibility?.passedTests || 0}
- **Failed:** ${summary.browserCompatibility?.failedTests || 0}

### ♿ Accessibility Compliance
- **WCAG AA Compliant Colors:** ${summary.accessibilityCompliance?.wcagAACompliant || 0}
- **WCAG AAA Compliant Colors:** ${summary.accessibilityCompliance?.wcagAAACompliant || 0}
- **Color Blind Accessible:** ${summary.accessibilityCompliance?.colorBlindAccessible || 0}
- **Keyboard Accessible:** ${summary.accessibilityCompliance?.keyboardAccessible || 0}

### 📱 Device Compatibility
#### Desktop
- **Compatible:** ${summary.deviceCompatibility?.desktop?.compatible || 0}/${summary.deviceCompatibility?.desktop?.total || 0}

#### Tablet  
- **Compatible:** ${summary.deviceCompatibility?.tablet?.compatible || 0}/${summary.deviceCompatibility?.tablet?.total || 0}

#### Mobile
- **Compatible:** ${summary.deviceCompatibility?.mobile?.compatible || 0}/${summary.deviceCompatibility?.mobile?.total || 0}

## Recommendations

${this.results.recommendations?.map((rec, index) => 
    `### ${index + 1}. ${rec.category} (${rec.priority} Priority)
${rec.recommendation}
`).join('\n') || 'No specific recommendations generated.'}

## Detailed Results

Detailed test results are available in the following files:
- \`browser-tests-[date].json\` - Cross-browser testing results
- \`accessibility-tests-[date].json\` - Accessibility compliance results  
- \`device-tests-[date].json\` - Device responsiveness results
- \`master-report.json\` - Complete results in JSON format

## Next Steps

1. Review all high-priority recommendations
2. Implement necessary fixes for critical issues
3. Re-run tests to validate improvements
4. Deploy green button implementation once all tests pass

---
*Report generated by TIP QA Testing & Validation Agent*
`;
    }

    getStatusEmoji(status) {
        const emojis = {
            'passed': '✅',
            'partial': '⚠️',
            'failed': '❌',
            'unknown': '❓'
        };
        return emojis[status] || '❓';
    }

    async runAllTests() {
        try {
            await this.initializeTestRun();
            
            // Run all test suites
            if (this.config.parallel) {
                // Run tests in parallel for faster execution
                const [browserReport, accessibilityReport, deviceReport] = await Promise.allSettled([
                    this.runBrowserTests(),
                    this.runAccessibilityTests(), 
                    this.runDeviceTests()
                ]);
                
                // Handle any failures
                [browserReport, accessibilityReport, deviceReport].forEach((result, index) => {
                    if (result.status === 'rejected') {
                        const testTypes = ['browser', 'accessibility', 'device'];
                        console.error(`❌ ${testTypes[index]} tests failed:`, result.reason);
                    }
                });
                
            } else {
                // Run tests sequentially for better logging and debugging
                await this.runBrowserTests();
                await this.runAccessibilityTests();
                await this.runDeviceTests();
            }
            
            // Generate master report
            await this.generateMasterReport();
            
            // Final summary
            console.log('\n🎉 Testing Complete!');
            console.log('='.repeat(50));
            console.log(`📊 Overall Status: ${this.results.summary.overallStatus?.toUpperCase()}`);
            console.log(`📁 Reports saved to: ${this.config.outputDir}`);
            console.log(`⏱️  Completed: ${new Date().toLocaleString()}`);
            
            return this.results;
            
        } catch (error) {
            console.error('\n💥 Master test run failed:', error.message);
            console.error('Stack trace:', error.stack);
            throw error;
        }
    }
}

// Export for use in other modules
module.exports = MasterTestRunner;

// Run tests if called directly
if (require.main === module) {
    const runner = new MasterTestRunner();
    
    // Parse command line arguments
    const args = process.argv.slice(2);
    if (args.includes('--parallel')) {
        runner.config.parallel = true;
    }
    if (args.includes('--html')) {
        runner.config.reportFormat = 'html';
    }
    
    runner.runAllTests()
        .then(results => {
            console.log('\n✅ All tests completed successfully!');
            process.exit(0);
        })
        .catch(error => {
            console.error('\n❌ Test execution failed:', error.message);
            process.exit(1);
        });
}