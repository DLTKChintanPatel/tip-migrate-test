#!/usr/bin/env ts-node

import { TestOrchestrator } from './TestOrchestrator';

/**
 * Main test runner script for TIP Integration Testing Framework
 */
async function main() {
  const args = process.argv.slice(2);
  const environment = process.env.TEST_ENVIRONMENT || 'development';
  
  console.log('🔧 TIP Integration Testing Framework');
  console.log(`Environment: ${environment}`);
  console.log('=====================================\n');

  const orchestrator = new TestOrchestrator(environment);

  try {
    let summary;

    if (args.includes('--smoke')) {
      console.log('Running Quick Smoke Tests...');
      summary = await orchestrator.executeQuickSmokeTests();
    } else if (args.includes('--production')) {
      console.log('Running Production Readiness Tests...');
      summary = await orchestrator.executeProductionReadinessTests();
    } else {
      console.log('Running Full Test Suite...');
      summary = await orchestrator.executeProductionReadinessTests();
    }

    // Exit with appropriate code
    if (summary.overallPassRate >= 90) {
      console.log('\n✅ All tests completed successfully!');
      process.exit(0);
    } else if (summary.overallPassRate >= 70) {
      console.log('\n⚠️ Tests completed with warnings.');
      process.exit(1);
    } else {
      console.log('\n❌ Tests failed with critical issues.');
      process.exit(2);
    }

  } catch (error) {
    console.error('\n💥 Test execution failed:', error.message);
    console.error(error.stack);
    process.exit(3);
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', error.message);
  console.error(error.stack);
  process.exit(4);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(5);
});

// Run the main function
if (require.main === module) {
  main();
}

export { main };