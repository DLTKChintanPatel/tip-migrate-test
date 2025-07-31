import { TestBase, TestUser, ConcurrentTestRunner } from '../utils/TestBase';
import { RecordLockLoadTests } from '../load-testing/RecordLockLoadTests';

export interface PerformanceTestResult {
  testName: string;
  success: boolean;
  throughput: number; // operations per second
  averageLatency: number; // milliseconds
  maxLatency: number;
  memoryUsage: number; // estimated MB
  cpuUsage: number; // estimated percentage
  duration: number;
  errors: string[];
}

export class PerformanceTests extends TestBase {
  private loadTests: RecordLockLoadTests;

  constructor(environment: string = 'development') {
    super(environment);
    this.loadTests = new RecordLockLoadTests(environment);
  }

  public async testRealisticUserLoad(): Promise<PerformanceTestResult> {
    const testName = 'Realistic User Load Performance';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      // Simulate realistic user behavior patterns
      const config = {
        concurrencyLevel: 25,
        testDuration: 120000, // 2 minutes
        rampUpTime: 30000,    // 30 seconds
        rampDownTime: 30000,  // 30 seconds
        targetThroughput: 75, // 3 operations per user per second
        recordPool: Array.from({length: 15}, (_, i) => 17000 + i),
        moduleCode: 'performanceTest'
      };

      const loadTestResult = await this.loadTests.runBasicLoadTest(config);
      
      const endTime = Date.now();
      
      // Estimate resource usage (simulation)
      const estimatedMemoryMB = config.concurrencyLevel * 2.5; // 2.5MB per user
      const estimatedCpuUsage = Math.min(config.concurrencyLevel * 1.2, 100); // 1.2% per user, max 100%

      return {
        testName,
        success: loadTestResult.success,
        throughput: loadTestResult.metrics.throughput,
        averageLatency: loadTestResult.metrics.averageResponseTime,
        maxLatency: loadTestResult.metrics.maxResponseTime,
        memoryUsage: estimatedMemoryMB,
        cpuUsage: estimatedCpuUsage,
        duration: endTime - startTime,
        errors: loadTestResult.errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);
      return {
        testName,
        success: false,
        throughput: 0,
        averageLatency: 0,
        maxLatency: 0,
        memoryUsage: 0,
        cpuUsage: 0,
        duration: endTime - startTime,
        errors
      };
    }
  }

  public async runAllPerformanceTests(): Promise<PerformanceTestResult[]> {
    const results: PerformanceTestResult[] = [];
    
    console.log('=== Starting Performance Tests ===');
    
    results.push(await this.testRealisticUserLoad());
    
    console.log(`Performance Tests: ${results.filter(r => r.success).length}/${results.length} passed`);
    return results;
  }
}