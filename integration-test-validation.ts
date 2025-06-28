/**
 * Integration Test - Validates SmartSearch Component Structure
 * 
 * This file tests that all imports and dependencies are correctly resolved
 * for the reorganized SmartSearch component files.
 */

// Test imports for SmartSearch component
import { SmartSearchComponent } from './code/client/src/sm_client/app/components/smartSearch/smartSearch.component';
import { SmartSearchService, NlsSearchResponse, SmartSearchResult } from './code/client/src/sm_client/app/components/smartSearch/smartSearch.service';
import { SmartSearchDomain } from './code/client/src/sm_client/app/components/smartSearch/smartSearch.domain';
import { SmartSearchModule } from './code/client/src/sm_client/app/components/smartSearch/smartSearch.module';
import { smartSearchState } from './code/client/src/sm_client/app/components/smartSearch/smartSearch.state';

/**
 * Integration Test Class
 * Verifies that all components can be instantiated and dependencies resolved
 */
class SmartSearchIntegrationTest {

  /**
   * Test that all imports resolve correctly
   */
  static testImports(): boolean {
    console.log('Testing SmartSearch imports...');
    
    // Verify component class exists
    if (typeof SmartSearchComponent !== 'function') {
      throw new Error('SmartSearchComponent is not properly imported');
    }
    
    // Verify service class exists
    if (typeof SmartSearchService !== 'function') {
      throw new Error('SmartSearchService is not properly imported');
    }
    
    // Verify domain class exists
    if (typeof SmartSearchDomain !== 'function') {
      throw new Error('SmartSearchDomain is not properly imported');
    }
    
    // Verify module class exists
    if (typeof SmartSearchModule !== 'function') {
      throw new Error('SmartSearchModule is not properly imported');
    }
    
    // Verify state configuration exists
    if (!smartSearchState || typeof smartSearchState !== 'object') {
      throw new Error('smartSearchState is not properly imported');
    }
    
    console.log('✅ All SmartSearch imports are valid');
    return true;
  }

  /**
   * Test component structure
   */
  static testComponentStructure(): boolean {
    console.log('Testing SmartSearch component structure...');
    
    // Verify component has required properties
    const componentPrototype = SmartSearchComponent.prototype;
    
    const requiredMethods = [
      'ngOnInit',
      'performSearch',
      'selectQuery',
      'clearQuery',
      'onKeyPress',
      'onInputChange'
    ];
    
    for (const method of requiredMethods) {
      if (typeof componentPrototype[method] !== 'function') {
        throw new Error(`SmartSearchComponent is missing required method: ${method}`);
      }
    }
    
    console.log('✅ SmartSearch component structure is valid');
    return true;
  }

  /**
   * Test state configuration structure
   */
  static testStateConfiguration(): boolean {
    console.log('Testing SmartSearch state configuration...');
    
    // Verify state has required properties
    if (!smartSearchState.name) {
      throw new Error('smartSearchState is missing name property');
    }
    
    if (!smartSearchState.url) {
      throw new Error('smartSearchState is missing url property');
    }
    
    if (!smartSearchState.component) {
      throw new Error('smartSearchState is missing component property');
    }
    
    // Verify state name follows TIP convention
    if (!smartSearchState.name.startsWith('app.')) {
      console.warn('⚠️ State name does not follow app.* convention:', smartSearchState.name);
    }
    
    console.log('✅ SmartSearch state configuration is valid');
    return true;
  }

  /**
   * Run all integration tests
   */
  static runAllTests(): boolean {
    console.log('🧪 Running SmartSearch Integration Tests...\n');
    
    try {
      this.testImports();
      this.testComponentStructure();
      this.testStateConfiguration();
      
      console.log('\n🎉 All SmartSearch integration tests passed!');
      console.log('📁 Component structure is properly organized');
      console.log('🔗 All imports and dependencies are correctly resolved');
      console.log('🎯 Ready for integration into TIP application');
      
      return true;
    } catch (error) {
      console.error('\n❌ Integration test failed:', error.message);
      return false;
    }
  }
}

// Export for external testing
export default SmartSearchIntegrationTest;

// Run tests if this file is executed directly
if (typeof module !== 'undefined' && require.main === module) {
  SmartSearchIntegrationTest.runAllTests();
}