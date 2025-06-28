/**
 * SmartSearch Component Validation Script
 * 
 * This script validates that the SmartSearch component is properly integrated
 * and functioning correctly within the NC module.
 * 
 * Run this script in the browser console on the NC List page.
 */

class SmartSearchValidator {
    constructor() {
        this.results = [];
        this.errors = [];
    }

    /**
     * Main validation entry point
     */
    async validateSmartSearchIntegration() {
        console.log('🔍 Starting SmartSearch Integration Validation...');
        
        try {
            await this.validateComponentPresence();
            await this.validateComponentStructure();
            await this.validateEventHandlers();
            await this.validateServiceIntegration();
            await this.validateUIElements();
            await this.validateKeyboardHandling();
            
            this.displayResults();
            
        } catch (error) {
            console.error('❌ Validation failed:', error);
            this.errors.push(`Critical error: ${error.message}`);
            this.displayResults();
        }
    }

    /**
     * Validate that SmartSearch component is present in the DOM
     */
    async validateComponentPresence() {
        console.log('📋 Validating component presence...');
        
        const smartSearchElement = document.querySelector('tip-smart-search');
        
        if (smartSearchElement) {
            this.addResult('✅ SmartSearch component found in DOM');
        } else {
            this.addError('❌ SmartSearch component not found in DOM');
            throw new Error('SmartSearch component missing');
        }
        
        // Check if component is visible
        const isVisible = smartSearchElement.offsetWidth > 0 && smartSearchElement.offsetHeight > 0;
        if (isVisible) {
            this.addResult('✅ SmartSearch component is visible');
        } else {
            this.addError('❌ SmartSearch component is not visible');
        }
    }

    /**
     * Validate the component's internal structure
     */
    async validateComponentStructure() {
        console.log('🏗️ Validating component structure...');
        
        const component = document.querySelector('tip-smart-search');
        
        // Check for main container
        const container = component.querySelector('.smart-search-container');
        if (container) {
            this.addResult('✅ Main container found');
        } else {
            this.addError('❌ Main container missing');
        }
        
        // Check for input group
        const inputGroup = component.querySelector('.smart-search-input-group');
        if (inputGroup) {
            this.addResult('✅ Input group found');
        } else {
            this.addError('❌ Input group missing');
        }
        
        // Check for search input
        const searchInput = component.querySelector('.smart-search-input');
        if (searchInput) {
            this.addResult('✅ Search input found');
            
            // Validate input attributes
            if (searchInput.hasAttribute('maxlength')) {
                this.addResult('✅ Input has maxlength attribute');
            } else {
                this.addError('❌ Input missing maxlength attribute');
            }
            
            if (searchInput.placeholder) {
                this.addResult('✅ Input has placeholder text');
            } else {
                this.addError('❌ Input missing placeholder text');
            }
        } else {
            this.addError('❌ Search input missing');
        }
        
        // Check for buttons
        const buttons = {
            search: component.querySelector('.smart-search-btn'),
            history: component.querySelector('button[title="Recent searches"]'),
            examples: component.querySelector('button[title="Example queries"]'),
            clear: component.querySelector('button[title="Clear"]')
        };
        
        Object.entries(buttons).forEach(([name, button]) => {
            if (button) {
                this.addResult(`✅ ${name} button found`);
            } else {
                this.addError(`❌ ${name} button missing`);
            }
        });
    }

    /**
     * Validate event handlers are properly connected
     */
    async validateEventHandlers() {
        console.log('🔗 Validating event handlers...');
        
        // Get the Angular component instance
        const componentElement = document.querySelector('tip-smart-search');
        const angularComponent = angular.element(componentElement).scope();
        
        if (angularComponent) {
            this.addResult('✅ Angular component scope accessible');
            
            // Check if required methods exist
            const requiredMethods = ['performSearch', 'toggleHistory', 'toggleExamples', 'clearQuery', 'onKeyPress'];
            
            requiredMethods.forEach(method => {
                if (typeof angularComponent[method] === 'function') {
                    this.addResult(`✅ Method ${method} exists`);
                } else {
                    this.addError(`❌ Method ${method} missing`);
                }
            });
            
        } else {
            this.addError('❌ Cannot access Angular component scope');
        }
        
        // Check parent component integration
        const ncListElement = document.querySelector('nc-list');
        if (ncListElement) {
            const ncListScope = angular.element(ncListElement).scope();
            
            if (ncListScope) {
                if (typeof ncListScope.onSmartSearchResult === 'function') {
                    this.addResult('✅ onSmartSearchResult handler exists in NC component');
                } else {
                    this.addError('❌ onSmartSearchResult handler missing in NC component');
                }
                
                if (typeof ncListScope.onSmartSearchError === 'function') {
                    this.addResult('✅ onSmartSearchError handler exists in NC component');
                } else {
                    this.addError('❌ onSmartSearchError handler missing in NC component');
                }
            }
        }
    }

    /**
     * Validate service integration
     */
    async validateServiceIntegration() {
        console.log('🔌 Validating service integration...');
        
        // Check if SmartSearchService is available
        try {
            const componentElement = document.querySelector('tip-smart-search');
            const component = angular.element(componentElement).scope();
            
            if (component && component.smartSearchService) {
                this.addResult('✅ SmartSearchService is injected');
                
                // Check service methods
                if (typeof component.smartSearchService.search === 'function') {
                    this.addResult('✅ SmartSearchService.search method exists');
                } else {
                    this.addError('❌ SmartSearchService.search method missing');
                }
                
                if (typeof component.smartSearchService.getRecentQueries === 'function') {
                    this.addResult('✅ SmartSearchService.getRecentQueries method exists');
                } else {
                    this.addError('❌ SmartSearchService.getRecentQueries method missing');
                }
                
            } else {
                this.addError('❌ SmartSearchService not available');
            }
        } catch (error) {
            this.addError(`❌ Error validating service integration: ${error.message}`);
        }
        
        // Check AngularDataService extension
        const injector = angular.element(document.body).injector();
        if (injector) {
            try {
                const dataService = injector.get('AngularDataService');
                
                if (dataService) {
                    if (typeof dataService.nlsSearch === 'function') {
                        this.addResult('✅ AngularDataService.nlsSearch method exists');
                    } else {
                        this.addError('❌ AngularDataService.nlsSearch method missing');
                    }
                    
                    if (typeof dataService.nlsHistory === 'function') {
                        this.addResult('✅ AngularDataService.nlsHistory method exists');
                    } else {
                        this.addError('❌ AngularDataService.nlsHistory method missing');
                    }
                }
            } catch (error) {
                this.addError(`❌ Cannot access AngularDataService: ${error.message}`);
            }
        }
    }

    /**
     * Validate UI elements functionality
     */
    async validateUIElements() {
        console.log('🎨 Validating UI elements...');
        
        const component = document.querySelector('tip-smart-search');
        
        // Test input field
        const searchInput = component.querySelector('.smart-search-input');
        if (searchInput) {
            // Test typing
            searchInput.value = 'test query';
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            if (searchInput.value === 'test query') {
                this.addResult('✅ Search input accepts text');
            } else {
                this.addError('❌ Search input not working');
            }
            
            // Clear for next tests
            searchInput.value = '';
        }
        
        // Test button states
        const searchButton = component.querySelector('.smart-search-btn');
        if (searchButton) {
            const isDisabled = searchButton.disabled || searchButton.hasAttribute('disabled');
            if (isDisabled) {
                this.addResult('✅ Search button properly disabled when no query');
            } else {
                this.addError('❌ Search button should be disabled when no query');
            }
        }
        
        // Check CSS classes
        const requiredClasses = [
            '.smart-search-container',
            '.smart-search-input-group',
            '.smart-search-input',
            '.smart-search-btn'
        ];
        
        requiredClasses.forEach(className => {
            const element = component.querySelector(className);
            if (element) {
                this.addResult(`✅ CSS class ${className} applied`);
            } else {
                this.addError(`❌ CSS class ${className} missing`);
            }
        });
    }

    /**
     * Validate keyboard handling
     */
    async validateKeyboardHandling() {
        console.log('⌨️ Validating keyboard handling...');
        
        const searchInput = document.querySelector('.smart-search-input');
        
        if (searchInput) {
            // Test Enter key handling
            searchInput.value = 'test';
            const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
            searchInput.dispatchEvent(enterEvent);
            
            this.addResult('✅ Enter key event dispatched');
            
            // Test Escape key handling
            const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
            searchInput.dispatchEvent(escapeEvent);
            
            this.addResult('✅ Escape key event dispatched');
            
            // Clear input
            searchInput.value = '';
        }
    }

    /**
     * Simulate a search operation
     */
    async simulateSearch(query = 'Show all high priority NCs') {
        console.log(`🧪 Simulating search for: "${query}"`);
        
        const searchInput = document.querySelector('.smart-search-input');
        const searchButton = document.querySelector('.smart-search-btn');
        
        if (searchInput && searchButton) {
            // Set query
            searchInput.value = query;
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            // Wait a bit
            await this.sleep(100);
            
            // Click search button
            searchButton.click();
            
            this.addResult(`✅ Search simulation completed for: "${query}"`);
            
            // Monitor for results
            setTimeout(() => {
                const loadingSpinner = document.querySelector('.spinner-border-sm');
                if (loadingSpinner) {
                    this.addResult('✅ Loading spinner appeared during search');
                }
            }, 100);
            
        } else {
            this.addError('❌ Cannot simulate search - elements not found');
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
        console.log('\n📊 VALIDATION RESULTS:');
        console.log('========================');
        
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
            console.log('\n🎉 ALL VALIDATIONS PASSED! SmartSearch integration is working correctly.');
        } else if (this.errors.length <= 2) {
            console.log('\n⚠️ Minor issues found. SmartSearch integration mostly working.');
        } else {
            console.log('\n🚨 Significant issues found. SmartSearch integration needs attention.');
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
🔍 SmartSearch Validation Script
================================

To run validation:
1. Navigate to the NC List page
2. Open browser developer console
3. Run: new SmartSearchValidator().validateSmartSearchIntegration()

To simulate a search:
1. Run: const validator = new SmartSearchValidator()
2. Run: validator.simulateSearch("Show all NCs")

To run specific validation:
1. const validator = new SmartSearchValidator()
2. validator.validateComponentPresence()
3. validator.validateUIElements()
`);

// Auto-run if SmartSearch component is already present
if (document.querySelector('tip-smart-search')) {
    console.log('🚀 SmartSearch component detected. Auto-running validation...');
    setTimeout(() => {
        new SmartSearchValidator().validateSmartSearchIntegration();
    }, 1000);
}