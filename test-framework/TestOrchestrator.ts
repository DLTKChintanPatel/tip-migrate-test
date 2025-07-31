import { TestBase } from './utils/TestBase';
import { ConcurrentUserAccessTests } from './end-to-end/ConcurrentUserAccessTests';
import { RecordLockLoadTests } from './load-testing/RecordLockLoadTests';
import { WebSocketIntegrationTests } from './websocket-testing/WebSocketIntegrationTests';
import { RedisPubSubTests } from './redis-testing/RedisPubSubTests';
import { DatabaseConsistencyTests } from './database-testing/DatabaseConsistencyTests';
import { ConflictResolutionTests } from './conflict-resolution/ConflictResolutionTests';
import { SecurityTests } from './security-testing/SecurityTests';
import { PerformanceTests } from './performance-testing/PerformanceTests';
import { BrowserCompatibilityTests } from './browser-compatibility/BrowserCompatibilityTests';
import { RegressionTests } from './regression-testing/RegressionTests';

export interface TestExecutionPlan {
  includeEndToEnd: boolean;
  includeLoadTesting: boolean;
  includeWebSocket: boolean;
  includeRedis: boolean;
  includeDatabase: boolean;
  includeConflictResolution: boolean;
  includeSecurity: boolean;
  includePerformance: boolean;
  includeBrowserCompatibility: boolean;
  includeRegression: boolean;
}

export interface TestExecutionSummary {
  totalTestSuites: number;
  passedSuites: number;
  failedSuites: number;
  totalDuration: number;
  overallPassRate: number;
  criticalFailures: string[];
  recommendations: string[];
}

export class TestOrchestrator extends TestBase {
  private concurrentAccessTests: ConcurrentUserAccessTests;
  private loadTests: RecordLockLoadTests;
  private webSocketTests: WebSocketIntegrationTests;
  private redisTests: RedisPubSubTests;
  private databaseTests: DatabaseConsistencyTests;
  private conflictResolutionTests: ConflictResolutionTests;
  private securityTests: SecurityTests;
  private performanceTests: PerformanceTests;
  private browserCompatibilityTests: BrowserCompatibilityTests;
  private regressionTests: RegressionTests;

  constructor(environment: string = 'development') {
    super(environment);
    
    // Initialize all test suites
    this.concurrentAccessTests = new ConcurrentUserAccessTests(environment);
    this.loadTests = new RecordLockLoadTests(environment);
    this.webSocketTests = new WebSocketIntegrationTests(environment);
    this.redisTests = new RedisPubSubTests(environment);
    this.databaseTests = new DatabaseConsistencyTests(environment);
    this.conflictResolutionTests = new ConflictResolutionTests(environment);
    this.securityTests = new SecurityTests(environment);
    this.performanceTests = new PerformanceTests(environment);
    this.browserCompatibilityTests = new BrowserCompatibilityTests(environment);
    this.regressionTests = new RegressionTests(environment);
  }

  /**
   * Executes comprehensive integration testing based on the execution plan
   */
  public async executeComprehensiveTestSuite(plan: TestExecutionPlan): Promise<TestExecutionSummary> {
    const startTime = Date.now();
    let totalTestSuites = 0;
    let passedSuites = 0;
    let failedSuites = 0;
    const criticalFailures: string[] = [];
    const recommendations: string[] = [];

    console.log('🚀 Starting Comprehensive Integration Testing Suite');
    console.log('==================================================');

    try {
      // Execute End-to-End Tests
      if (plan.includeEndToEnd) {
        console.log('\n📋 Executing End-to-End Concurrent User Access Tests...');
        try {
          const results = await this.concurrentAccessTests.runAllConcurrentAccessTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ End-to-End Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ End-to-End Tests: FAILED');
            criticalFailures.push('End-to-end concurrent access tests failed');
            recommendations.push('Review record locking mechanism and conflict detection');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`End-to-end tests error: ${error.message}`);
        }
      }

      // Execute Load Tests
      if (plan.includeLoadTesting) {
        console.log('\n⚡ Executing High-Concurrency Load Tests...');
        try {
          const results = await this.loadTests.runComprehensiveLoadTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Load Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Load Tests: FAILED');
            criticalFailures.push('Load testing revealed performance issues');
            recommendations.push('Optimize record lock operations and database performance');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Load tests error: ${error.message}`);
        }
      }

      // Execute WebSocket Tests
      if (plan.includeWebSocket) {
        console.log('\n🌐 Executing WebSocket Integration Tests...');
        try {
          const results = await this.webSocketTests.runComprehensiveWebSocketTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ WebSocket Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ WebSocket Tests: FAILED');
            criticalFailures.push('WebSocket connectivity or messaging issues detected');
            recommendations.push('Check WebSocket server configuration and message routing');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`WebSocket tests error: ${error.message}`);
        }
      }

      // Execute Redis Tests
      if (plan.includeRedis) {
        console.log('\n📡 Executing Redis Pub/Sub Tests...');
        try {
          const results = await this.redisTests.runComprehensiveRedisPubSubTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Redis Pub/Sub Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Redis Pub/Sub Tests: FAILED');
            criticalFailures.push('Redis pub/sub message delivery issues detected');
            recommendations.push('Verify Redis configuration and network connectivity');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Redis tests error: ${error.message}`);
        }
      }

      // Execute Database Consistency Tests
      if (plan.includeDatabase) {
        console.log('\n🗄️ Executing Database Consistency Tests...');
        try {
          const results = await this.databaseTests.runComprehensiveDatabaseConsistencyTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Database Consistency Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Database Consistency Tests: FAILED');
            criticalFailures.push('Database consistency violations detected');
            recommendations.push('Review database transaction handling and lock mechanisms');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Database tests error: ${error.message}`);
        }
      }

      // Execute Conflict Resolution Tests
      if (plan.includeConflictResolution) {
        console.log('\n⚔️ Executing Conflict Resolution Tests...');
        try {
          const results = await this.conflictResolutionTests.runAllConflictResolutionTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Conflict Resolution Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Conflict Resolution Tests: FAILED');
            criticalFailures.push('Conflict resolution mechanisms not working properly');
            recommendations.push('Improve conflict detection and user notification systems');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Conflict resolution tests error: ${error.message}`);
        }
      }

      // Execute Security Tests
      if (plan.includeSecurity) {
        console.log('\n🔒 Executing Security Tests...');
        try {
          const results = await this.securityTests.runAllSecurityTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Security Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Security Tests: FAILED');
            criticalFailures.push('Security vulnerabilities detected');
            recommendations.push('Address authentication and authorization issues immediately');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Security tests error: ${error.message}`);
        }
      }

      // Execute Performance Tests
      if (plan.includePerformance) {
        console.log('\n🚀 Executing Performance Tests...');
        try {
          const results = await this.performanceTests.runAllPerformanceTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Performance Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Performance Tests: FAILED');
            criticalFailures.push('Performance benchmarks not met');
            recommendations.push('Optimize system performance for realistic user loads');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Performance tests error: ${error.message}`);
        }
      }

      // Execute Browser Compatibility Tests
      if (plan.includeBrowserCompatibility) {
        console.log('\n🌍 Executing Browser Compatibility Tests...');
        try {
          const results = await this.browserCompatibilityTests.runAllBrowserCompatibilityTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Browser Compatibility Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Browser Compatibility Tests: FAILED');
            criticalFailures.push('Browser compatibility issues detected');
            recommendations.push('Address WebSocket support issues in specific browsers');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Browser compatibility tests error: ${error.message}`);
        }
      }

      // Execute Regression Tests
      if (plan.includeRegression) {
        console.log('\n🔄 Executing Regression Tests...');
        try {
          const results = await this.regressionTests.runAllRegressionTests();
          totalTestSuites++;
          const passed = results.every(r => r.success);
          if (passed) {
            passedSuites++;
            console.log('✅ Regression Tests: PASSED');
          } else {
            failedSuites++;
            console.log('❌ Regression Tests: FAILED');
            criticalFailures.push('Regression in core functionality detected');
            recommendations.push('Critical regression issues require immediate attention');
          }
        } catch (error) {
          totalTestSuites++;
          failedSuites++;
          criticalFailures.push(`Regression tests error: ${error.message}`);
        }
      }

      // Cleanup resources
      await this.cleanup();

      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const overallPassRate = totalTestSuites > 0 ? (passedSuites / totalTestSuites) * 100 : 0;

      // Generate final summary
      console.log('\n📊 TEST EXECUTION SUMMARY');
      console.log('==========================');
      console.log(`Total Test Suites: ${totalTestSuites}`);
      console.log(`Passed: ${passedSuites}`);
      console.log(`Failed: ${failedSuites}`);
      console.log(`Pass Rate: ${overallPassRate.toFixed(2)}%`);
      console.log(`Total Duration: ${(totalDuration / 1000).toFixed(2)} seconds`);

      if (criticalFailures.length > 0) {
        console.log('\n❌ CRITICAL FAILURES:');
        criticalFailures.forEach(failure => console.log(`  - ${failure}`));
      }

      if (recommendations.length > 0) {
        console.log('\n💡 RECOMMENDATIONS:');
        recommendations.forEach(rec => console.log(`  - ${rec}`));
      }

      if (overallPassRate >= 90) {
        console.log('\n🎉 OVERALL RESULT: SYSTEM READY FOR PRODUCTION');
      } else if (overallPassRate >= 70) {
        console.log('\n⚠️ OVERALL RESULT: SYSTEM NEEDS IMPROVEMENTS BEFORE PRODUCTION');
      } else {
        console.log('\n🚨 OVERALL RESULT: SYSTEM NOT READY FOR PRODUCTION - CRITICAL ISSUES DETECTED');
      }

      return {
        totalTestSuites,
        passedSuites,
        failedSuites,
        totalDuration,
        overallPassRate,
        criticalFailures,
        recommendations
      };

    } catch (error) {
      const endTime = Date.now();
      console.error('\n💥 CRITICAL ERROR IN TEST EXECUTION:', error.message);
      
      return {
        totalTestSuites,
        passedSuites,
        failedSuites,
        totalDuration: endTime - startTime,
        overallPassRate: 0,
        criticalFailures: [`Test execution error: ${error.message}`],
        recommendations: ['Fix test execution infrastructure before proceeding']
      };
    }
  }

  /**
   * Executes a quick smoke test suite for CI/CD
   */
  public async executeQuickSmokeTests(): Promise<TestExecutionSummary> {
    const plan: TestExecutionPlan = {
      includeEndToEnd: true,
      includeLoadTesting: false, // Skip for quick tests
      includeWebSocket: true,
      includeRedis: true,
      includeDatabase: false, // Skip for quick tests
      includeConflictResolution: true,
      includeSecurity: true,
      includePerformance: false, // Skip for quick tests
      includeBrowserCompatibility: false, // Skip for quick tests
      includeRegression: true
    };

    return await this.executeComprehensiveTestSuite(plan);
  }

  /**
   * Executes full production readiness test suite
   */
  public async executeProductionReadinessTests(): Promise<TestExecutionSummary> {
    const plan: TestExecutionPlan = {
      includeEndToEnd: true,
      includeLoadTesting: true,
      includeWebSocket: true,
      includeRedis: true,
      includeDatabase: true,
      includeConflictResolution: true,
      includeSecurity: true,
      includePerformance: true,
      includeBrowserCompatibility: true,
      includeRegression: true
    };

    return await this.executeComprehensiveTestSuite(plan);
  }

  /**
   * Cleanup all test resources
   */
  private async cleanup(): Promise<void> {
    try {
      await Promise.all([
        this.concurrentAccessTests.cleanup(),
        this.webSocketTests.cleanup(),
        this.redisTests.cleanup(),
        this.conflictResolutionTests.cleanup(),
        this.securityTests.cleanup()
      ]);
    } catch (error) {
      console.warn('Warning: Some cleanup operations failed:', error.message);
    }
  }
}