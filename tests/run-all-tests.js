#!/usr/bin/env node

/**
 * Master test runner for TIP Lock Management System
 * Orchestrates all test suites and generates comprehensive reports
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs').promises;
const path = require('path');

class TestRunner {
    constructor() {
        this.results = {
            startTime: Date.now(),
            endTime: null,
            suites: {},
            summary: {
                total: 0,
                passed: 0,
                failed: 0,
                skipped: 0
            },
            coverage: {},
            performance: {}
        };
        
        this.testSuites = [
            {
                name: 'Unit Tests - Client',
                command: 'npm run test:unit:client',
                timeout: 300000, // 5 minutes
                required: true
            },
            {
                name: 'Unit Tests - Server',
                command: 'npm run test:unit:server',
                timeout: 300000,
                required: true
            },
            {
                name: 'Integration Tests',
                command: 'npm run test:integration',
                timeout: 600000, // 10 minutes
                required: true
            },
            {
                name: 'End-to-End Tests',
                command: 'npm run test:e2e',
                timeout: 1800000, // 30 minutes
                required: false // Optional as they require full environment
            },
            {
                name: 'Concurrent User Tests',
                command: 'npm run test:concurrent',
                timeout: 900000, // 15 minutes
                required: false
            },
            {
                name: 'Performance Tests',
                command: 'npm run test:performance',
                timeout: 1800000, // 30 minutes
                required: false
            },
            {
                name: 'Cross-Browser Tests',
                command: 'npm run test:cross-browser',
                timeout: 2700000, // 45 minutes
                required: false
            },
            {
                name: 'Mobile Tests',
                command: 'npm run test:mobile',
                timeout: 1800000, // 30 minutes
                required: false
            }
        ];
    }
    
    /**
     * Print banner
     */
    printBanner() {
        console.log('================================================================================');
        console.log('                    TIP Lock Management System - Test Suite');
        console.log('================================================================================');
        console.log('');
        console.log('Comprehensive testing for:');
        console.log('- Unit Tests (Client & Server)');
        console.log('- Integration Tests (WebSocket-Redis-Database)');
        console.log('- End-to-End User Workflows');
        console.log('- Concurrent User Scenarios');
        console.log('- Performance & Load Testing');
        console.log('- Cross-Browser Compatibility');
        console.log('- Mobile Device Testing');
        console.log('');
        console.log('================================================================================');
        console.log('');
    }
    
    /**
     * Check prerequisites
     */
    async checkPrerequisites() {
        console.log('🔍 Checking prerequisites...');
        
        const checks = [
            {
                name: 'Node.js',
                check: () => {
                    try {
                        const version = execSync('node --version', { encoding: 'utf8' }).trim();
                        return { success: true, version };
                    } catch (error) {
                        return { success: false, error: error.message };
                    }
                }
            },
            {
                name: 'NPM Dependencies',
                check: async () => {
                    try {
                        const packageJson = JSON.parse(await fs.readFile('./package.json', 'utf8'));
                        return { success: true, dependencies: Object.keys(packageJson.dependencies || {}).length };
                    } catch (error) {
                        return { success: false, error: error.message };
                    }
                }
            },
            {
                name: 'Test Directories',
                check: async () => {
                    const requiredDirs = ['unit', 'integration', 'e2e', 'utils'];
                    const missing = [];
                    
                    for (const dir of requiredDirs) {
                        try {
                            await fs.access(path.join('.', dir));
                        } catch {
                            missing.push(dir);
                        }
                    }
                    
                    return missing.length === 0 ? 
                        { success: true, directories: requiredDirs.length } :
                        { success: false, missing };
                }
            }
        ];
        
        let allPassed = true;
        
        for (const check of checks) {
            const result = await check.check();
            
            if (result.success) {
                console.log(`✅ ${check.name}: OK`);
                if (result.version) console.log(`   Version: ${result.version}`);
                if (result.dependencies) console.log(`   Dependencies: ${result.dependencies}`);
                if (result.directories) console.log(`   Directories: ${result.directories}`);
            } else {
                console.log(`❌ ${check.name}: FAILED`);
                console.log(`   Error: ${result.error || JSON.stringify(result.missing)}`);
                allPassed = false;
            }
        }
        
        if (!allPassed) {
            throw new Error('Prerequisites check failed');
        }
        
        console.log('✅ All prerequisites met');
        console.log('');
    }
    
    /**
     * Setup test environment
     */
    async setupEnvironment() {
        console.log('🔧 Setting up test environment...');
        
        try {
            // Run test data setup
            console.log('Setting up test data...');
            execSync('node utils/setup-test-data.js', { 
                stdio: 'inherit',
                cwd: __dirname,
                timeout: 60000
            });
            
            console.log('✅ Test environment setup complete');
            console.log('');
        } catch (error) {
            console.warn('⚠️  Test environment setup failed (continuing with limited setup):', error.message);
            console.log('');
        }
    }
    
    /**
     * Run a single test suite
     */
    async runTestSuite(suite) {
        console.log(`🧪 Running ${suite.name}...`);
        
        const startTime = Date.now();
        
        return new Promise((resolve) => {
            const child = spawn('npm', ['run', suite.command.replace('npm run ', '')], {
                stdio: 'pipe',
                shell: true,
                cwd: __dirname
            });
            
            let stdout = '';
            let stderr = '';
            
            child.stdout.on('data', (data) => {
                stdout += data.toString();
                // Real-time output for long-running tests
                if (suite.timeout > 600000) { // For tests longer than 10 minutes
                    process.stdout.write(data);
                }
            });
            
            child.stderr.on('data', (data) => {
                stderr += data.toString();
            });
            
            const timer = setTimeout(() => {
                child.kill('SIGTERM');
                resolve({
                    success: false,
                    error: 'Test suite timed out',
                    duration: Date.now() - startTime,
                    stdout,
                    stderr
                });
            }, suite.timeout);
            
            child.on('close', (code) => {
                clearTimeout(timer);
                
                const duration = Date.now() - startTime;
                const success = code === 0;
                
                if (success) {
                    console.log(`✅ ${suite.name} completed in ${duration}ms`);
                } else {
                    console.log(`❌ ${suite.name} failed in ${duration}ms (exit code: ${code})`);
                    if (stderr) {
                        console.log('Error output:', stderr.substring(0, 500));
                    }
                }
                
                resolve({
                    success,
                    duration,
                    exitCode: code,
                    stdout,
                    stderr
                });
            });
        });
    }
    
    /**
     * Parse test results from stdout
     */
    parseTestResults(stdout) {
        const results = {
            total: 0,
            passed: 0,
            failed: 0,
            skipped: 0
        };
        
        // Try to parse Mocha output
        const mochaMatch = stdout.match(/(\d+) passing.*?(\d+) failing/);
        if (mochaMatch) {
            results.passed = parseInt(mochaMatch[1]);
            results.failed = parseInt(mochaMatch[2]);
            results.total = results.passed + results.failed;
        }
        
        // Try to parse Jest output
        const jestMatch = stdout.match(/Tests:\s+(\d+) failed.*?(\d+) passed.*?(\d+) total/);
        if (jestMatch) {
            results.failed = parseInt(jestMatch[1]);
            results.passed = parseInt(jestMatch[2]);
            results.total = parseInt(jestMatch[3]);
        }
        
        // Try to parse generic output
        if (results.total === 0) {
            const passMatch = stdout.match(/(\d+) pass/i);
            const failMatch = stdout.match(/(\d+) fail/i);
            
            if (passMatch) results.passed = parseInt(passMatch[1]);
            if (failMatch) results.failed = parseInt(failMatch[1]);
            
            results.total = results.passed + results.failed;
        }
        
        return results;
    }
    
    /**
     * Run all test suites
     */
    async runAllTests() {
        console.log('🚀 Starting test execution...');
        console.log('');
        
        for (const suite of this.testSuites) {
            try {
                const result = await this.runTestSuite(suite);
                
                const parsedResults = this.parseTestResults(result.stdout || '');
                
                this.results.suites[suite.name] = {
                    ...result,
                    tests: parsedResults,
                    required: suite.required
                };
                
                // Update summary
                this.results.summary.total += parsedResults.total;
                this.results.summary.passed += parsedResults.passed;
                this.results.summary.failed += parsedResults.failed;
                this.results.summary.skipped += parsedResults.skipped;
                
                // If required test fails, consider stopping
                if (suite.required && !result.success) {
                    console.log(`❌ Required test suite "${suite.name}" failed`);
                    
                    const continueAnyway = process.env.FORCE_CONTINUE === 'true';
                    if (!continueAnyway) {
                        console.log('Stopping test execution due to required test failure');
                        console.log('Set FORCE_CONTINUE=true to continue anyway');
                        break;
                    } else {
                        console.log('Continuing due to FORCE_CONTINUE=true');
                    }
                }
                
            } catch (error) {
                console.log(`❌ ${suite.name} encountered an error:`, error.message);
                
                this.results.suites[suite.name] = {
                    success: false,
                    error: error.message,
                    duration: 0,
                    tests: { total: 0, passed: 0, failed: 1, skipped: 0 },
                    required: suite.required
                };
                
                this.results.summary.failed += 1;
            }
            
            console.log('');
        }
    }
    
    /**
     * Cleanup test environment
     */
    async cleanupEnvironment() {
        console.log('🧹 Cleaning up test environment...');
        
        try {
            execSync('node utils/cleanup-test-data.js', { 
                stdio: 'inherit',
                cwd: __dirname,
                timeout: 60000
            });
            
            console.log('✅ Test environment cleanup complete');
        } catch (error) {
            console.warn('⚠️  Test cleanup failed:', error.message);
        }
    }
    
    /**
     * Generate comprehensive test report
     */
    async generateReport() {
        this.results.endTime = Date.now();
        const totalDuration = this.results.endTime - this.results.startTime;
        
        console.log('');
        console.log('================================================================================');
        console.log('                             TEST EXECUTION SUMMARY');
        console.log('================================================================================');
        console.log('');
        
        // Overall summary
        console.log('📊 Overall Results:');
        console.log(`   Total Duration: ${Math.round(totalDuration / 1000)}s`);
        console.log(`   Total Tests: ${this.results.summary.total}`);
        console.log(`   Passed: ${this.results.summary.passed}`);
        console.log(`   Failed: ${this.results.summary.failed}`);
        console.log(`   Skipped: ${this.results.summary.skipped}`);
        
        const successRate = this.results.summary.total > 0 ? 
            (this.results.summary.passed / this.results.summary.total * 100).toFixed(2) : 0;
        console.log(`   Success Rate: ${successRate}%`);
        console.log('');
        
        // Suite-by-suite breakdown
        console.log('📋 Suite Breakdown:');
        for (const [suiteName, suiteResult] of Object.entries(this.results.suites)) {
            const status = suiteResult.success ? '✅' : '❌';
            const required = suiteResult.required ? '(Required)' : '(Optional)';
            const duration = Math.round((suiteResult.duration || 0) / 1000);
            const tests = suiteResult.tests || { total: 0, passed: 0, failed: 0 };
            
            console.log(`   ${status} ${suiteName} ${required}`);
            console.log(`      Duration: ${duration}s`);
            console.log(`      Tests: ${tests.total} total, ${tests.passed} passed, ${tests.failed} failed`);
            
            if (suiteResult.error) {
                console.log(`      Error: ${suiteResult.error}`);
            }
        }
        
        console.log('');
        
        // Recommendations
        console.log('💡 Recommendations:');
        const failedRequired = Object.values(this.results.suites)
            .filter(suite => suite.required && !suite.success);
        
        if (failedRequired.length > 0) {
            console.log('   - Fix required test failures before deployment');
            console.log('   - Review error logs for failed required suites');
        }
        
        const failedOptional = Object.values(this.results.suites)
            .filter(suite => !suite.required && !suite.success);
        
        if (failedOptional.length > 0) {
            console.log('   - Consider investigating optional test failures');
            console.log('   - Optional tests may require specific environment setup');
        }
        
        if (this.results.summary.failed === 0) {
            console.log('   - All tests passed! System is ready for deployment');
        }
        
        console.log('');
        
        // Write detailed report to file
        const reportPath = `./test-results/comprehensive-test-report-${Date.now()}.json`;
        try {
            await fs.mkdir('./test-results', { recursive: true });
            await fs.writeFile(reportPath, JSON.stringify(this.results, null, 2));
            console.log(`📄 Detailed report written to: ${reportPath}`);
        } catch (error) {
            console.warn('Could not write detailed report:', error.message);
        }
        
        console.log('');
        console.log('================================================================================');
        
        // Return appropriate exit code
        const hasRequiredFailures = Object.values(this.results.suites)
            .some(suite => suite.required && !suite.success);
        
        return hasRequiredFailures ? 1 : 0;
    }
    
    /**
     * Main execution method
     */
    async run() {
        try {
            this.printBanner();
            await this.checkPrerequisites();
            await this.setupEnvironment();
            await this.runAllTests();
            await this.cleanupEnvironment();
            
            const exitCode = await this.generateReport();
            process.exit(exitCode);
            
        } catch (error) {
            console.error('❌ Test runner failed:', error.message);
            
            // Attempt cleanup even on failure
            try {
                await this.cleanupEnvironment();
            } catch (cleanupError) {
                console.warn('Cleanup also failed:', cleanupError.message);
            }
            
            process.exit(1);
        }
    }
}

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
    suiteFilter: null,
    skipSetup: false,
    skipCleanup: false
};

for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
        case '--suite':
            options.suiteFilter = args[i + 1];
            i++;
            break;
        case '--skip-setup':
            options.skipSetup = true;
            break;
        case '--skip-cleanup':
            options.skipCleanup = true;
            break;
        case '--help':
            console.log('TIP Lock Management Test Runner');
            console.log('');
            console.log('Usage: node run-all-tests.js [options]');
            console.log('');
            console.log('Options:');
            console.log('  --suite <name>     Run only the specified test suite');
            console.log('  --skip-setup       Skip test environment setup');
            console.log('  --skip-cleanup     Skip test environment cleanup');
            console.log('  --help             Show this help message');
            console.log('');
            console.log('Environment Variables:');
            console.log('  FORCE_CONTINUE=true   Continue running tests even if required tests fail');
            console.log('  BASE_URL=<url>        Override base URL for testing');
            console.log('  WS_URL=<url>          Override WebSocket URL for testing');
            process.exit(0);
    }
}

// Run the test suite
if (require.main === module) {
    const runner = new TestRunner();
    
    // Apply options
    if (options.suiteFilter) {
        runner.testSuites = runner.testSuites.filter(suite => 
            suite.name.toLowerCase().includes(options.suiteFilter.toLowerCase())
        );
    }
    
    runner.run();
}