import { TestBase } from '../utils/TestBase';
import { ConcurrentUserAccessTests } from '../end-to-end/ConcurrentUserAccessTests';
import { RecordLockLoadTests } from '../load-testing/RecordLockLoadTests';
import { WebSocketIntegrationTests } from '../websocket-testing/WebSocketIntegrationTests';
import { RedisPubSubTests } from '../redis-testing/RedisPubSubTests';

export interface RegressionTestSuite {
  suiteName: string;
  testCount: number;
  passCount: number;
  failCount: number;
  duration: number;
  criticalFailures: string[];
}

export interface RegressionTestResult {
  testName: string;
  success: boolean;
  suites: RegressionTestSuite[];
  overallPassRate: number;
  criticalIssues: string[];
  duration: number;
  errors: string[];
}

export class RegressionTests extends TestBase {
  private concurrentTests: ConcurrentUserAccessTests;
  private loadTests: RecordLockLoadTests;
  private webSocketTests: WebSocketIntegrationTests;
  private redisTests: RedisPubSubTests;

  constructor(environment: string = 'development') {
    super(environment);
    this.concurrentTests = new ConcurrentUserAccessTests(environment);
    this.loadTests = new RecordLockLoadTests(environment);
    this.webSocketTests = new WebSocketIntegrationTests(environment);
    this.redisTests = new RedisPubSubTests(environment);
  }

  public async runContinuousIntegrationRegressionSuite(): Promise<RegressionTestResult> {
    const testName = 'CI Regression Test Suite';
    const startTime = Date.now();
    const errors: string[] = [];
    const criticalIssues: string[] = [];
    const suites: RegressionTestSuite[] = [];

    try {
      console.log('=== Starting CI Regression Test Suite ===');

      // Suite 1: Core concurrent access tests
      console.log('Running: Core Concurrent Access Suite');
      const concurrentStartTime = Date.now();
      
      try {
        const concurrentResults = await this.concurrentTests.runAllConcurrentAccessTests();
        const passCount = concurrentResults.filter(r => r.success).length;
        const failCount = concurrentResults.length - passCount;
        
        if (failCount > 0) {
          criticalIssues.push(`${failCount} concurrent access tests failed`);
        }

        suites.push({
          suiteName: 'Concurrent Access Tests',
          testCount: concurrentResults.length,
          passCount,
          failCount,
          duration: Date.now() - concurrentStartTime,
          criticalFailures: concurrentResults
            .filter(r => !r.success)
            .map(r => r.scenarioName)
        });

      } catch (error) {
        errors.push(`Concurrent access suite failed: ${error.message}`);
        criticalIssues.push('Concurrent access test suite completely failed');
      }

      // Suite 2: Load testing (lightweight for CI)
      console.log('Running: Load Testing Suite');
      const loadStartTime = Date.now();
      
      try {
        const lightweightConfig = {
          concurrencyLevel: 10,
          testDuration: 30000, // 30 seconds for CI
          rampUpTime: 5000,
          rampDownTime: 5000,
          targetThroughput: 20,
          recordPool: [18001, 18002, 18003],
          moduleCode: 'ciRegression'
        };

        const loadResult = await this.loadTests.runBasicLoadTest(lightweightConfig);
        
        suites.push({
          suiteName: 'Load Testing',
          testCount: 1,
          passCount: loadResult.success ? 1 : 0,
          failCount: loadResult.success ? 0 : 1,
          duration: Date.now() - loadStartTime,
          criticalFailures: loadResult.success ? [] : ['Load test failed']
        });

        if (!loadResult.success) {
          criticalIssues.push('Load testing failed in CI environment');
        }

      } catch (error) {
        errors.push(`Load testing suite failed: ${error.message}`);
      }

      // Suite 3: WebSocket integration tests
      console.log('Running: WebSocket Integration Suite');
      const wsStartTime = Date.now();
      
      try {
        const wsResults = await this.webSocketTests.runComprehensiveWebSocketTests();
        const passCount = wsResults.filter(r => r.success).length;
        const failCount = wsResults.length - passCount;

        suites.push({
          suiteName: 'WebSocket Integration',
          testCount: wsResults.length,
          passCount,
          failCount,
          duration: Date.now() - wsStartTime,
          criticalFailures: wsResults
            .filter(r => !r.success)
            .map(r => r.testName)
        });

        if (failCount > 0) {
          criticalIssues.push(`${failCount} WebSocket integration tests failed`);
        }

      } catch (error) {
        errors.push(`WebSocket integration suite failed: ${error.message}`);
      }

      // Suite 4: Redis pub/sub tests
      console.log('Running: Redis Pub/Sub Suite');
      const redisStartTime = Date.now();
      
      try {
        const redisResults = await this.redisTests.runComprehensiveRedisPubSubTests();
        const passCount = redisResults.filter(r => r.success).length;
        const failCount = redisResults.length - passCount;

        suites.push({
          suiteName: 'Redis Pub/Sub',
          testCount: redisResults.length,
          passCount,
          failCount,
          duration: Date.now() - redisStartTime,
          criticalFailures: redisResults
            .filter(r => !r.success)
            .map(r => r.testName)
        });

        if (failCount > 0) {
          criticalIssues.push(`${failCount} Redis pub/sub tests failed`);
        }

      } catch (error) {
        errors.push(`Redis pub/sub suite failed: ${error.message}`);
      }

      // Calculate overall metrics
      const totalTests = suites.reduce((sum, suite) => sum + suite.testCount, 0);
      const totalPassed = suites.reduce((sum, suite) => sum + suite.passCount, 0);
      const overallPassRate = totalTests > 0 ? (totalPassed / totalTests) * 100 : 0;

      // Clean up
      await this.concurrentTests.cleanup();
      await this.webSocketTests.cleanup();
      await this.redisTests.cleanup();

      const endTime = Date.now();

      return {
        testName,
        success: criticalIssues.length === 0 && overallPassRate >= 95, // 95% pass rate required
        suites,
        overallPassRate,
        criticalIssues,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);
      criticalIssues.push('Regression test suite encountered critical error');

      return {
        testName,
        success: false,
        suites,
        overallPassRate: 0,
        criticalIssues,
        duration: endTime - startTime,
        errors
      };
    }
  }

  public async runAllRegressionTests(): Promise<RegressionTestResult[]> {
    const results: RegressionTestResult[] = [];
    
    console.log('=== Starting Comprehensive Regression Tests ===');
    
    // CI Regression Suite
    results.push(await this.runContinuousIntegrationRegressionSuite());
    
    // Generate summary
    this.generateRegressionTestSummary(results);
    
    return results;
  }

  private generateRegressionTestSummary(results: RegressionTestResult[]): void {
    console.log('\n=== Regression Test Summary ===');
    
    results.forEach(result => {
      console.log(`\n${result.testName}: ${result.success ? 'PASS' : 'FAIL'}`);
      console.log(`Overall Pass Rate: ${result.overallPassRate.toFixed(2)}%`);
      console.log(`Duration: ${(result.duration / 1000).toFixed(2)}s`);
      
      if (result.criticalIssues.length > 0) {
        console.log('Critical Issues:');
        result.criticalIssues.forEach(issue => console.log(`  - ${issue}`));
      }

      console.log('Test Suites:');
      result.suites.forEach(suite => {
        console.log(`  ${suite.suiteName}: ${suite.passCount}/${suite.testCount} passed ` +
                   `(${((suite.passCount / suite.testCount) * 100).toFixed(1)}%) ` +
                   `[${(suite.duration / 1000).toFixed(1)}s]`);
      });
    });
  }
}