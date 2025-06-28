/**
 * SmartSearch Integration Validation Script
 * 
 * This script validates the integration between SmartSearch and the existing NC module,
 * ensuring that all existing functionality continues to work correctly.
 * 
 * Run this script in the browser console on the NC List page.
 */

class IntegrationValidator {
    constructor() {
        this.results = [];
        this.errors = [];
        this.originalQueryNc = null;
    }

    /**
     * Main integration validation entry point
     */
    async validateIntegration() {
        console.log('🔗 Starting SmartSearch Integration Validation...');
        
        try {
            await this.validateExistingFunctionality();
            await this.validateQueryIntegration();
            await this.validateEventFlow();
            await this.validateDataFlow();
            await this.validateErrorHandling();
            await this.validatePermissions();
            
            this.displayResults();
            
        } catch (error) {
            console.error('❌ Integration validation failed:', error);
            this.errors.push(`Critical error: ${error.message}`);
            this.displayResults();
        }
    }

    /**
     * Validate that existing NC functionality still works
     */
    async validateExistingFunctionality() {
        console.log('📋 Validating existing functionality preservation...');
        
        const ncListElement = document.querySelector('nc-list');
        if (!ncListElement) {
            this.addError('❌ NC List component not found');
            return;
        }
        
        const ncScope = angular.element(ncListElement).scope();
        if (!ncScope) {
            this.addError('❌ Cannot access NC List component scope');
            return;
        }
        
        // Check existing methods
        const requiredMethods = [
            'queryNc',
            'clearNcQuery',
            'loadNcListGrid',
            'checkOutSelected',
            'checkInSelected',
            'releaseSelected'
        ];
        
        requiredMethods.forEach(method => {
            if (typeof ncScope[method] === 'function') {
                this.addResult(`✅ Existing method ${method} preserved`);
            } else {
                this.addError(`❌ Existing method ${method} missing or modified`);
            }
        });
        
        // Check existing properties
        const requiredProperties = [
            'domain',
            'ncListGridConfig',
            'ncListGridHelper',
            'queryArg',
            'vari'
        ];
        
        requiredProperties.forEach(prop => {
            if (ncScope[prop] !== undefined) {
                this.addResult(`✅ Existing property ${prop} preserved`);
            } else {
                this.addError(`❌ Existing property ${prop} missing`);
            }
        });
        
        // Check if query builder is still present
        const queryBuilder = document.querySelector('tip-query-builder');
        if (queryBuilder) {
            this.addResult('✅ Existing query builder preserved');
        } else {
            this.addError('❌ Existing query builder missing');
        }
        
        // Check if grid is still present
        const grid = document.querySelector('tip-grid');
        if (grid) {
            this.addResult('✅ NC List grid preserved');
        } else {
            this.addError('❌ NC List grid missing');
        }
    }

    /**
     * Validate query integration
     */
    async validateQueryIntegration() {
        console.log('🔄 Validating query integration...');
        
        const ncListElement = document.querySelector('nc-list');
        const ncScope = angular.element(ncListElement).scope();
        
        if (!ncScope) {
            this.addError('❌ Cannot access NC scope for query validation');
            return;
        }
        
        // Store original queryNc method for comparison
        this.originalQueryNc = ncScope.queryNc;
        
        // Check if SmartSearch event handlers exist
        if (typeof ncScope.onSmartSearchResult === 'function') {
            this.addResult('✅ onSmartSearchResult handler exists');
            
            // Test the handler with mock data
            const mockResult = {
                params: {
                    queryType: 'NC',
                    conditions: '{"relation":"AND","conditions":[]}',
                    businessUnit: 'TEST',
                    loginId: 'testuser'
                },
                querySource: 'NLS',
                fromCache: false,
                queryId: 'test-123'
            };
            
            try {
                // Mock the queryNc method to capture calls
                let queryNcCalled = false;
                let queryNcParams = null;
                
                const originalQueryNc = ncScope.queryNc;
                ncScope.queryNc = function(params) {
                    queryNcCalled = true;
                    queryNcParams = params;
                    // Restore original method
                    ncScope.queryNc = originalQueryNc;
                };
                
                // Call the handler
                ncScope.onSmartSearchResult(mockResult);
                
                if (queryNcCalled) {
                    this.addResult('✅ onSmartSearchResult correctly calls queryNc');
                    
                    if (queryNcParams && queryNcParams.params && queryNcParams.querySource) {
                        this.addResult('✅ Query parameters passed correctly');
                    } else {
                        this.addError('❌ Query parameters not passed correctly');
                    }
                } else {
                    this.addError('❌ onSmartSearchResult does not call queryNc');
                }
                
            } catch (error) {
                this.addError(`❌ Error testing onSmartSearchResult: ${error.message}`);
            }
        } else {
            this.addError('❌ onSmartSearchResult handler missing');
        }
        
        if (typeof ncScope.onSmartSearchError === 'function') {
            this.addResult('✅ onSmartSearchError handler exists');
            
            // Test error handler
            try {
                ncScope.onSmartSearchError('Test error message');
                this.addResult('✅ onSmartSearchError executes without errors');
            } catch (error) {
                this.addError(`❌ Error in onSmartSearchError: ${error.message}`);
            }
        } else {
            this.addError('❌ onSmartSearchError handler missing');
        }
    }

    /**
     * Validate event flow from SmartSearch to NC module
     */
    async validateEventFlow() {
        console.log('🌊 Validating event flow...');
        
        const smartSearchElement = document.querySelector('tip-smart-search');
        const ncListElement = document.querySelector('nc-list');
        
        if (!smartSearchElement) {
            this.addError('❌ SmartSearch component not found for event flow validation');
            return;
        }
        
        if (!ncListElement) {
            this.addError('❌ NC List component not found for event flow validation');
            return;
        }
        
        const smartSearchScope = angular.element(smartSearchElement).scope();
        const ncScope = angular.element(ncListElement).scope();
        
        if (!smartSearchScope || !ncScope) {
            this.addError('❌ Cannot access component scopes for event flow validation');
            return;
        }
        
        // Check event binding in HTML
        const smartSearchHtml = smartSearchElement.outerHTML;
        
        if (smartSearchHtml.includes('(searchResult)="onSmartSearchResult($event)"')) {
            this.addResult('✅ searchResult event properly bound');
        } else {
            this.addError('❌ searchResult event not properly bound');
        }
        
        if (smartSearchHtml.includes('(searchError)="onSmartSearchError($event)"')) {
            this.addResult('✅ searchError event properly bound');
        } else {
            this.addError('❌ searchError event not properly bound');
        }
        
        // Check if SmartSearch can emit events
        if (smartSearchScope.searchResult && typeof smartSearchScope.searchResult.emit === 'function') {
            this.addResult('✅ SmartSearch can emit searchResult events');
        } else {
            this.addError('❌ SmartSearch cannot emit searchResult events');
        }
        
        if (smartSearchScope.searchError && typeof smartSearchScope.searchError.emit === 'function') {
            this.addResult('✅ SmartSearch can emit searchError events');
        } else {
            this.addError('❌ SmartSearch cannot emit searchError events');
        }
    }

    /**
     * Validate data flow through the system
     */
    async validateDataFlow() {
        console.log('📊 Validating data flow...');
        
        const ncListElement = document.querySelector('nc-list');
        const ncScope = angular.element(ncListElement).scope();
        
        if (!ncScope) {
            this.addError('❌ Cannot access NC scope for data flow validation');
            return;
        }
        
        // Check domain object
        if (ncScope.domain) {
            this.addResult('✅ NC domain object accessible');
            
            // Check key domain properties
            const domainProperties = [
                'gridStateInfo',
                'lastQuery',
                'userHasEditAccess'
            ];
            
            domainProperties.forEach(prop => {
                if (ncScope.domain[prop] !== undefined) {
                    this.addResult(`✅ Domain property ${prop} accessible`);
                } else {
                    this.addError(`❌ Domain property ${prop} not accessible`);
                }
            });
        } else {
            this.addError('❌ NC domain object not accessible');
        }
        
        // Check grid configuration
        if (ncScope.ncListGridConfig) {
            this.addResult('✅ Grid configuration accessible');
        } else {
            this.addError('❌ Grid configuration not accessible');
        }
        
        // Check if custom store exists
        if (ncScope.ncListGridCustomStore) {
            this.addResult('✅ Custom store accessible');
        } else {
            this.addError('❌ Custom store not accessible');
        }
    }

    /**
     * Validate error handling
     */
    async validateErrorHandling() {
        console.log('🚨 Validating error handling...');
        
        const ncListElement = document.querySelector('nc-list');
        const ncScope = angular.element(ncListElement).scope();
        
        if (!ncScope) {
            this.addError('❌ Cannot access NC scope for error handling validation');
            return;
        }
        
        // Test error handler with various error types
        const testErrors = [
            'Network error occurred',
            'Invalid query format',
            'Authentication failed',
            'Server unavailable'
        ];
        
        testErrors.forEach(errorMsg => {
            try {
                if (typeof ncScope.onSmartSearchError === 'function') {
                    ncScope.onSmartSearchError(errorMsg);
                    this.addResult(`✅ Error handler processes: ${errorMsg}`);
                }
            } catch (error) {
                this.addError(`❌ Error handler failed for: ${errorMsg} - ${error.message}`);
            }
        });
        
        // Check notification service integration
        if (ncScope.notificationService) {
            this.addResult('✅ Notification service accessible for error display');
            
            // Check if notification service methods exist
            const notificationMethods = ['showErrorMessage', 'showSuccessMessage', 'showInfoMessage'];
            
            notificationMethods.forEach(method => {
                if (typeof ncScope.notificationService[method] === 'function') {
                    this.addResult(`✅ Notification method ${method} available`);
                } else {
                    this.addError(`❌ Notification method ${method} not available`);
                }
            });
        } else {
            this.addError('❌ Notification service not accessible');
        }
    }

    /**
     * Validate permissions and access controls
     */
    async validatePermissions() {
        console.log('🔐 Validating permissions and access controls...');
        
        const ncListElement = document.querySelector('nc-list');
        const ncScope = angular.element(ncListElement).scope();
        
        if (!ncScope) {
            this.addError('❌ Cannot access NC scope for permission validation');
            return;
        }
        
        // Check user data access
        if (ncScope.userData) {
            this.addResult('✅ User data accessible');
            
            // Check key user properties
            const userProperties = ['loginId', 'businessUnit', 'restrictSupplier'];
            
            userProperties.forEach(prop => {
                if (ncScope.userData[prop] !== undefined) {
                    this.addResult(`✅ User property ${prop} accessible`);
                } else {
                    this.addError(`❌ User property ${prop} not accessible`);
                }
            });
        } else {
            this.addError('❌ User data not accessible');
        }
        
        // Check domain access controls
        if (ncScope.domain) {
            if (ncScope.domain.userHasEditAccess !== undefined) {
                this.addResult('✅ Edit access control accessible');
            } else {
                this.addError('❌ Edit access control not accessible');
            }
            
            if (ncScope.domain.isShopFloorNc !== undefined) {
                this.addResult('✅ Shop floor NC flag accessible');
            } else {
                this.addError('❌ Shop floor NC flag not accessible');
            }
        }
        
        // Check if SmartSearch respects user permissions
        const smartSearchElement = document.querySelector('tip-smart-search');
        if (smartSearchElement) {
            // SmartSearch should be visible if user has access to NC module
            const isVisible = smartSearchElement.offsetWidth > 0 && smartSearchElement.offsetHeight > 0;
            if (isVisible) {
                this.addResult('✅ SmartSearch visible to authorized user');
            } else {
                this.addError('❌ SmartSearch not visible to authorized user');
            }
        }
    }

    /**
     * Test a complete workflow
     */
    async testCompleteWorkflow() {
        console.log('🔄 Testing complete workflow...');
        
        const smartSearchElement = document.querySelector('tip-smart-search');
        const searchInput = smartSearchElement?.querySelector('.smart-search-input');
        const searchButton = smartSearchElement?.querySelector('.smart-search-btn');
        
        if (!searchInput || !searchButton) {
            this.addError('❌ Cannot test workflow - SmartSearch elements not found');
            return;
        }
        
        const ncListElement = document.querySelector('nc-list');
        const ncScope = angular.element(ncListElement).scope();
        
        if (!ncScope) {
            this.addError('❌ Cannot test workflow - NC scope not accessible');
            return;
        }
        
        // Monitor for queryNc calls
        let workflowSteps = [];
        const originalQueryNc = ncScope.queryNc;
        
        ncScope.queryNc = function(params) {
            workflowSteps.push('queryNc called');
            workflowSteps.push(`Query source: ${params.querySource}`);
            workflowSteps.push(`Query type: ${params.params?.queryType}`);
            
            // Restore original method
            ncScope.queryNc = originalQueryNc;
        };
        
        try {
            // Simulate user input
            searchInput.value = 'Show all high priority NCs';
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            workflowSteps.push('User input simulated');
            
            // Wait a bit
            await this.sleep(100);
            
            // Click search button
            searchButton.click();
            workflowSteps.push('Search button clicked');
            
            // Wait for processing
            await this.sleep(500);
            
            if (workflowSteps.length > 2) {
                this.addResult('✅ Complete workflow test passed');
                workflowSteps.forEach(step => {
                    this.addResult(`  → ${step}`);
                });
            } else {
                this.addError('❌ Complete workflow test failed - insufficient steps');
            }
            
        } catch (error) {
            this.addError(`❌ Workflow test error: ${error.message}`);
        }
    }

    /**
     * Helper methods
     */
    addResult(message) {
        this.results.push(message);
        console.log(message);
    }

    addError(message) {
        this.errors.push(message);
        console.error(message);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Display validation results
     */
    displayResults() {
        console.log('\n📊 INTEGRATION VALIDATION RESULTS:');
        console.log('===================================');
        
        console.log(`\n✅ PASSED (${this.results.length}):`);
        this.results.forEach(result => console.log(result));
        
        if (this.errors.length > 0) {
            console.log(`\n❌ FAILED (${this.errors.length}):`);
            this.errors.forEach(error => console.error(error));
        }
        
        const total = this.results.length + this.errors.length;
        const successRate = ((this.results.length / total) * 100).toFixed(1);
        
        console.log(`\n📈 SUCCESS RATE: ${successRate}% (${this.results.length}/${total})`);
        
        if (this.errors.length === 0) {
            console.log('\n🎉 ALL INTEGRATION TESTS PASSED! SmartSearch is properly integrated.');
        } else if (this.errors.length <= 3) {
            console.log('\n⚠️ Minor integration issues found. Mostly working correctly.');
        } else {
            console.log('\n🚨 Significant integration issues found. Requires attention.');
        }
        
        return {
            passed: this.results.length,
            failed: this.errors.length,
            total: total,
            successRate: successRate,
            results: this.results,
            errors: this.errors
        };
    }
}

// Usage instructions
console.log(`
🔗 SmartSearch Integration Validation Script
==========================================

To run integration validation:
1. Navigate to the NC List page
2. Open browser developer console
3. Run: new IntegrationValidator().validateIntegration()

To test complete workflow:
1. Run: const validator = new IntegrationValidator()
2. Run: validator.testCompleteWorkflow()

To run specific validation:
1. const validator = new IntegrationValidator()
2. validator.validateExistingFunctionality()
3. validator.validateQueryIntegration()
`);

// Auto-run if both SmartSearch and NC components are present
if (document.querySelector('tip-smart-search') && document.querySelector('nc-list')) {
    console.log('🚀 Both components detected. Auto-running integration validation...');
    setTimeout(() => {
        new IntegrationValidator().validateIntegration();
    }, 1500);
}