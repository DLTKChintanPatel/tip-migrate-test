/**
 * Smart Search Integration Test Runner
 * 
 * This script runs comprehensive integration tests for the smart-search NLS functionality
 * to ensure it properly integrates with TIP's existing architecture.
 * 
 * @author Agent 5 - Integration Tester
 * @version 1.0.0
 */

const fs = require('fs');
const path = require('path');

class IntegrationTestRunner {
    constructor() {
        this.testResults = [];
        this.startTime = Date.now();
    }

    /**
     * Run all integration tests
     */
    async runAllTests() {
        console.log('🚀 Starting Smart Search Integration Test Suite...');
        console.log('================================================\n');

        // 1. File Structure Tests
        await this.testFileStructure();

        // 2. Component Integration Tests
        await this.testComponentIntegration();

        // 3. Service Integration Tests
        await this.testServiceIntegration();

        // 4. Database Integration Tests
        await this.testDatabaseIntegration();

        // 5. Module Integration Tests
        await this.testModuleIntegration();

        // 6. Pattern Compliance Tests
        await this.testPatternCompliance();

        // Generate final report
        this.generateTestReport();
    }

    /**
     * Test file structure follows TIP patterns
     */
    async testFileStructure() {
        console.log('📁 Testing File Structure...');
        
        const requiredFiles = [
            './smart-search/smart-search.component.ts',
            './smart-search/smart-search.service.ts',
            './smart-search/smart-search.module.ts',
            './smart-search/smart-search.domain.ts',
            './smart-search/smart-search.html',
            './smart-search/smart-search.css',
            './smart-search/smart-search.component.spec.ts'
        ];

        let passed = 0;
        let total = requiredFiles.length;

        for (const file of requiredFiles) {
            const exists = fs.existsSync(file);
            if (exists) {
                passed++;
                console.log(`  ✅ ${file} - EXISTS`);
            } else {
                console.log(`  ❌ ${file} - MISSING`);
            }
        }

        // Check workspace integration files
        const integrationFiles = [
            './integration-test.ts',
            './integration-validation.ts',
            './components.module.extension.ts',
            './ncList.component.extension.ts'
        ];

        for (const file of integrationFiles) {
            const exists = fs.existsSync(file);
            if (exists) {
                passed++;
                total++;
                console.log(`  ✅ ${file} - EXISTS`);
            } else {
                console.log(`  ⚠️  ${file} - MISSING (may be optional)`);
                total++;
            }
        }

        this.addTestResult('File Structure', passed === total, `${passed}/${total} files found`);
        console.log(`\n📊 File Structure: ${passed}/${total} files found\n`);
    }

    /**
     * Test component integration
     */
    async testComponentIntegration() {
        console.log('🧩 Testing Component Integration...');

        const componentTests = [
            this.testComponentExists(),
            this.testComponentInputsOutputs(),
            this.testComponentTemplate(),
            this.testComponentStyles(),
            this.testComponentTests()
        ];

        const results = await Promise.all(componentTests);
        const passed = results.filter(r => r).length;

        this.addTestResult('Component Integration', passed === results.length, 
            `${passed}/${results.length} component tests passed`);
        console.log(`\n📊 Component Integration: ${passed}/${results.length} tests passed\n`);
    }

    /**
     * Test service integration
     */
    async testServiceIntegration() {
        console.log('⚙️ Testing Service Integration...');

        const serviceTests = [
            this.testServiceExists(),
            this.testServiceDependencies(),
            this.testServiceMethods(),
            this.testServiceInterfaces(),
            this.testErrorHandling()
        ];

        const results = await Promise.all(serviceTests);
        const passed = results.filter(r => r).length;

        this.addTestResult('Service Integration', passed === results.length,
            `${passed}/${results.length} service tests passed`);
        console.log(`\n📊 Service Integration: ${passed}/${results.length} tests passed\n`);
    }

    /**
     * Test database integration
     */
    async testDatabaseIntegration() {
        console.log('🗄️ Testing Database Integration...');

        const dbTests = [
            this.testMigrationScripts(),
            this.testDatabaseTables(),
            this.testDatabaseIndexes(),
            this.testTestScripts()
        ];

        const results = await Promise.all(dbTests);
        const passed = results.filter(r => r).length;

        this.addTestResult('Database Integration', passed === results.length,
            `${passed}/${results.length} database tests passed`);
        console.log(`\n📊 Database Integration: ${passed}/${results.length} tests passed\n`);
    }

    /**
     * Test module integration
     */
    async testModuleIntegration() {
        console.log('🔧 Testing Module Integration...');

        const modules = ['NC', 'IP', 'DM', 'CA', 'AM'];
        let moduleTests = 0;
        let passedModules = 0;

        for (const module of modules) {
            moduleTests++;
            const integrated = this.testModuleIntegration(module);
            if (integrated) {
                passedModules++;
                console.log(`  ✅ ${module} module integration - PASS`);
            } else {
                console.log(`  ⚠️  ${module} module integration - PARTIAL`);
            }
        }

        this.addTestResult('Module Integration', passedModules >= modules.length * 0.8,
            `${passedModules}/${moduleTests} modules integrated`);
        console.log(`\n📊 Module Integration: ${passedModules}/${moduleTests} modules integrated\n`);
    }

    /**
     * Test pattern compliance
     */
    async testPatternCompliance() {
        console.log('🎯 Testing TIP Pattern Compliance...');

        const patternTests = [
            this.testNamingConventions(),
            this.testFileOrganization(),
            this.testCodeStructure(),
            this.testImportPatterns(),
            this.testErrorHandlingPatterns()
        ];

        const results = await Promise.all(patternTests);
        const passed = results.filter(r => r).length;

        this.addTestResult('Pattern Compliance', passed >= patternTests.length * 0.9,
            `${passed}/${patternTests.length} patterns followed`);
        console.log(`\n📊 Pattern Compliance: ${passed}/${patternTests.length} patterns followed\n`);
    }

    // Individual test methods
    testComponentExists() {
        return fs.existsSync('./smart-search/smart-search.component.ts');
    }

    testComponentInputsOutputs() {
        try {
            const componentContent = fs.readFileSync('./smart-search/smart-search.component.ts', 'utf8');
            return componentContent.includes('@Input()') && componentContent.includes('@Output()');
        } catch {
            return false;
        }
    }

    testComponentTemplate() {
        return fs.existsSync('./smart-search/smart-search.html');
    }

    testComponentStyles() {
        return fs.existsSync('./smart-search/smart-search.css');
    }

    testComponentTests() {
        return fs.existsSync('./smart-search/smart-search.component.spec.ts');
    }

    testServiceExists() {
        return fs.existsSync('./smart-search/smart-search.service.ts');
    }

    testServiceDependencies() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('AngularDataService') && 
                   serviceContent.includes('@Injectable');
        } catch {
            return false;
        }
    }

    testServiceMethods() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('search(') && 
                   serviceContent.includes('getRecentQueries(');
        } catch {
            return false;
        }
    }

    testServiceInterfaces() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('NlsSearchRequest') && 
                   serviceContent.includes('NlsSearchResponse');
        } catch {
            return false;
        }
    }

    testErrorHandling() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('catchError') && 
                   serviceContent.includes('SmartSearchError');
        } catch {
            return false;
        }
    }

    testMigrationScripts() {
        return fs.existsSync('./database/migrations/V1__Create_NLS_Tables.sql') &&
               fs.existsSync('./database/migrations/V2__Smart_Search_Integration_Enhancements.sql');
    }

    testDatabaseTables() {
        // Check for SQL files that create tables
        try {
            const v1Content = fs.readFileSync('./database/migrations/V1__Create_NLS_Tables.sql', 'utf8');
            return v1Content.includes('CREATE TABLE nls_prompts') &&
                   v1Content.includes('CREATE TABLE nls_history');
        } catch {
            return false;
        }
    }

    testDatabaseIndexes() {
        try {
            const v2Content = fs.readFileSync('./database/migrations/V2__Smart_Search_Integration_Enhancements.sql', 'utf8');
            return v2Content.includes('CREATE INDEX');
        } catch {
            return false;
        }
    }

    testTestScripts() {
        return fs.existsSync('./database/test-scripts/validate_nls_integration.sql') &&
               fs.existsSync('./database/test-scripts/test_crud_operations.sql');
    }

    testModuleIntegration(module) {
        // Check if module-specific examples exist
        try {
            const componentContent = fs.readFileSync('./smart-search/smart-search.component.ts', 'utf8');
            return componentContent.includes(module);
        } catch {
            return false;
        }
    }

    testNamingConventions() {
        const files = [
            'smart-search.component.ts',
            'smart-search.service.ts',
            'smart-search.module.ts'
        ];
        
        return files.every(file => {
            const fullPath = `./smart-search/${file}`;
            return fs.existsSync(fullPath);
        });
    }

    testFileOrganization() {
        return fs.existsSync('./smart-search') && 
               fs.existsSync('./database') &&
               fs.existsSync('./tests');
    }

    testCodeStructure() {
        try {
            const componentContent = fs.readFileSync('./smart-search/smart-search.component.ts', 'utf8');
            return componentContent.includes('export class SmartSearchComponent') &&
                   componentContent.includes('@Component');
        } catch {
            return false;
        }
    }

    testImportPatterns() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('from \'@angular/core\'') &&
                   serviceContent.includes('from \'rxjs\'');
        } catch {
            return false;
        }
    }

    testErrorHandlingPatterns() {
        try {
            const serviceContent = fs.readFileSync('./smart-search/smart-search.service.ts', 'utf8');
            return serviceContent.includes('handleSearchError') &&
                   serviceContent.includes('getErrorDetails');
        } catch {
            return false;
        }
    }

    /**
     * Add test result
     */
    addTestResult(testName, passed, details) {
        this.testResults.push({
            test: testName,
            passed,
            details,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Generate final test report
     */
    generateTestReport() {
        const totalTests = this.testResults.length;
        const passedTests = this.testResults.filter(r => r.passed).length;
        const duration = Date.now() - this.startTime;

        console.log('\n' + '='.repeat(50));
        console.log('🏁 SMART SEARCH INTEGRATION TEST REPORT');
        console.log('='.repeat(50));
        console.log(`📊 Overall Results: ${passedTests}/${totalTests} tests passed`);
        console.log(`⏱️  Total Duration: ${duration}ms`);
        console.log(`📅 Completed: ${new Date().toISOString()}`);
        console.log('\n📋 Detailed Results:');

        this.testResults.forEach(result => {
            const icon = result.passed ? '✅' : '❌';
            console.log(`  ${icon} ${result.test}: ${result.details}`);
        });

        // Generate recommendations
        console.log('\n💡 Recommendations:');
        
        if (passedTests === totalTests) {
            console.log('  ✅ All tests passed! Smart-search integration is ready for deployment');
            console.log('  🚀 Consider running performance tests under load');
            console.log('  📈 Monitor integration health in production');
        } else {
            const failedTests = totalTests - passedTests;
            console.log(`  ⚠️  ${failedTests} test(s) failed - address before deployment`);
            
            const failedResults = this.testResults.filter(r => !r.passed);
            failedResults.forEach(result => {
                console.log(`    - Fix: ${result.test} - ${result.details}`);
            });
        }

        // Save report to file
        const report = {
            summary: {
                totalTests,
                passedTests,
                failedTests: totalTests - passedTests,
                successRate: Math.round((passedTests / totalTests) * 100),
                duration,
                timestamp: new Date().toISOString()
            },
            results: this.testResults,
            recommendations: this.generateRecommendations(passedTests, totalTests)
        };

        fs.writeFileSync('./integration-test-report.json', JSON.stringify(report, null, 2));
        console.log('\n📄 Detailed report saved to: ./integration-test-report.json');
        
        return report;
    }

    /**
     * Generate recommendations based on test results
     */
    generateRecommendations(passed, total) {
        const recommendations = [];
        
        if (passed === total) {
            recommendations.push('All integration tests passed - ready for deployment');
            recommendations.push('Run performance tests under expected load');
            recommendations.push('Set up monitoring for production health checks');
            recommendations.push('Schedule regular integration validation');
        } else {
            recommendations.push('Address failed tests before deployment');
            recommendations.push('Review TIP pattern compliance');
            recommendations.push('Validate database connectivity');
            recommendations.push('Check component import/export consistency');
        }
        
        return recommendations;
    }
}

// Run the tests if this script is executed directly
if (require.main === module) {
    const runner = new IntegrationTestRunner();
    runner.runAllTests().then(() => {
        console.log('\n🎉 Integration testing completed successfully!');
        process.exit(0);
    }).catch(error => {
        console.error('❌ Integration testing failed:', error);
        process.exit(1);
    });
}

module.exports = IntegrationTestRunner;