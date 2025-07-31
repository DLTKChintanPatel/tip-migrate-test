import { TestBase, TestUser, ConcurrentTestRunner } from '../utils/TestBase';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';
import { RedisTestUtils } from '../utils/RedisTestUtils';

export interface LoadTestConfiguration {
  concurrencyLevel: number;
  testDuration: number; // in milliseconds
  rampUpTime: number;
  rampDownTime: number;
  targetThroughput: number; // operations per second
  recordPool: number[]; // Pool of record IDs to test with
  moduleCode: string;
}

export interface LoadTestMetrics {
  totalOperations: number;
  successfulOperations: number;
  failedOperations: number;
  averageResponseTime: number;
  maxResponseTime: number;
  minResponseTime: number;
  throughput: number; // operations per second
  errorRate: number;
  concurrencyLevel: number;
  lockAcquisitionFailures: number;
  lockTimeouts: number;
  responseTimes: number[];
  operationTypes: {
    acquire: number;
    release: number;
    check: number;
  };
}

export interface LoadTestResult {
  testName: string;
  configuration: LoadTestConfiguration;
  metrics: LoadTestMetrics;
  success: boolean;
  startTime: string;
  endTime: string;
  duration: number;
  errors: string[];
}

export class RecordLockLoadTests extends TestBase {
  private recordLockUtils: RecordLockTestUtils;
  private redisUtils: RedisTestUtils;
  private loadTestUsers: TestUser[] = [];

  constructor(environment: string = 'development') {
    super(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
    this.redisUtils = new RedisTestUtils(environment);
    this.initializeLoadTestUsers();
  }

  private initializeLoadTestUsers(): void {
    // Create a pool of test users for load testing
    for (let i = 1; i <= 100; i++) {
      this.loadTestUsers.push({
        username: `loadtest_user_${i}`,
        password: 'password123',
        role: 'QUALITY_INSPECTOR',
        businessUnit: `BU${String(i % 10).padStart(3, '0')}`
      });
    }
  }

  /**
   * Basic load test for record lock operations
   */
  public async runBasicLoadTest(config: LoadTestConfiguration): Promise<LoadTestResult> {
    const testName = `BasicLoadTest_${config.concurrencyLevel}_users`;
    const startTime = Date.now();
    const errors: string[] = [];
    const responseTimes: number[] = [];
    
    let totalOperations = 0;
    let successfulOperations = 0;
    let failedOperations = 0;
    let lockAcquisitionFailures = 0;
    let lockTimeouts = 0;
    const operationTypes = { acquire: 0, release: 0, check: 0 };

    try {
      const users = this.loadTestUsers.slice(0, config.concurrencyLevel);
      const testEndTime = startTime + config.testDuration;
      
      // Create Redis connection for pub/sub
      const redisConnection = await this.redisUtils.createConnection();
      
      const concurrentRunner = new ConcurrentTestRunner();

      // Create load test workers
      users.forEach((user, userIndex) => {
        concurrentRunner.addTest(async () => {
          const userMetrics = {
            operations: 0,
            successes: 0,
            failures: 0,
            responseTimes: [] as number[]
          };

          // Ramp up delay
          const rampUpDelay = (config.rampUpTime / config.concurrencyLevel) * userIndex;
          await this.sleep(rampUpDelay);

          while (Date.now() < testEndTime - config.rampDownTime) {
            const recordId = config.recordPool[Math.floor(Math.random() * config.recordPool.length)];
            const operationStartTime = Date.now();

            try {
              // Random operation type
              const operationType = Math.random();
              
              if (operationType < 0.5) {
                // Acquire lock
                operationTypes.acquire++;
                await this.recordLockUtils.acquireRecordLock(recordId, config.moduleCode, user);
                
                // Hold lock for random time (50-500ms)
                await this.sleep(Math.random() * 450 + 50);
                
                // Release lock
                operationTypes.release++;
                await this.recordLockUtils.releaseRecordLock(recordId, config.moduleCode, user);
                
              } else if (operationType < 0.8) {
                // Check lock status
                operationTypes.check++;
                await this.recordLockUtils.checkRecordLockStatus(recordId, config.moduleCode);
                
              } else {
                // Publish lock event via Redis
                const lockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
                  'LOCK',
                  recordId,
                  config.moduleCode,
                  user
                );
                await this.redisUtils.publishRecordLockEvent(redisConnection, lockEvent);
              }

              const responseTime = Date.now() - operationStartTime;
              userMetrics.responseTimes.push(responseTime);
              userMetrics.successes++;
              
            } catch (error) {
              const responseTime = Date.now() - operationStartTime;
              userMetrics.responseTimes.push(responseTime);
              userMetrics.failures++;
              
              if (error.message.includes('lock')) {
                lockAcquisitionFailures++;
              } else if (error.message.includes('timeout')) {
                lockTimeouts++;
              }
            }
            
            userMetrics.operations++;
            
            // Throttle to target throughput
            const expectedOperationTime = 1000 / (config.targetThroughput / config.concurrencyLevel);
            const actualOperationTime = Date.now() - operationStartTime;
            const sleepTime = Math.max(0, expectedOperationTime - actualOperationTime);
            
            if (sleepTime > 0) {
              await this.sleep(sleepTime);
            }
          }

          return userMetrics;
        });
      });

      // Execute load test
      const userResults = await concurrentRunner.runAllTests();
      
      // Aggregate metrics
      userResults.forEach(result => {
        totalOperations += result.operations;
        successfulOperations += result.successes;
        failedOperations += result.failures;
        responseTimes.push(...result.responseTimes);
      });

      // Clean up Redis connection
      await this.redisUtils.closeConnection(redisConnection);

      const endTime = Date.now();
      const duration = endTime - startTime;
      const actualThroughput = totalOperations / (duration / 1000);

      const metrics: LoadTestMetrics = {
        totalOperations,
        successfulOperations,
        failedOperations,
        averageResponseTime: responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length,
        maxResponseTime: Math.max(...responseTimes),
        minResponseTime: Math.min(...responseTimes),
        throughput: actualThroughput,
        errorRate: (failedOperations / totalOperations) * 100,
        concurrencyLevel: config.concurrencyLevel,
        lockAcquisitionFailures,
        lockTimeouts,
        responseTimes,
        operationTypes
      };

      return {
        testName,
        configuration: config,
        metrics,
        success: metrics.errorRate < 5, // Success if error rate is under 5%
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        configuration: config,
        metrics: {
          totalOperations,
          successfulOperations,
          failedOperations,
          averageResponseTime: 0,
          maxResponseTime: 0,
          minResponseTime: 0,
          throughput: 0,
          errorRate: 100,
          concurrencyLevel: config.concurrencyLevel,
          lockAcquisitionFailures,
          lockTimeouts,
          responseTimes,
          operationTypes
        },
        success: false,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Stress test with increasing concurrency levels
   */
  public async runStressTest(): Promise<LoadTestResult[]> {
    const results: LoadTestResult[] = [];
    const concurrencyLevels = this.config.performance.concurrencyLevels;
    
    console.log('Starting Record Lock Stress Test...');

    for (const concurrencyLevel of concurrencyLevels) {
      console.log(`Testing with ${concurrencyLevel} concurrent users...`);

      const config: LoadTestConfiguration = {
        concurrencyLevel,
        testDuration: 60000, // 1 minute
        rampUpTime: 10000,   // 10 seconds
        rampDownTime: 10000, // 10 seconds
        targetThroughput: concurrencyLevel * 2, // 2 operations per user per second
        recordPool: [1001, 1002, 1003, 1004, 1005], // 5 test records
        moduleCode: 'nonconformance'
      };

      const result = await this.runBasicLoadTest(config);
      results.push(result);

      // Wait between tests to allow system recovery
      await this.sleep(5000);
    }

    return results;
  }

  /**
   * Endurance test - sustained load over extended period
   */
  public async runEnduranceTest(): Promise<LoadTestResult> {
    console.log('Starting Record Lock Endurance Test...');

    const config: LoadTestConfiguration = {
      concurrencyLevel: 25,
      testDuration: 300000, // 5 minutes
      rampUpTime: 30000,    // 30 seconds
      rampDownTime: 30000,  // 30 seconds
      targetThroughput: 50, // 50 operations per second total
      recordPool: Array.from({length: 20}, (_, i) => 2001 + i), // 20 test records
      moduleCode: 'correctiveAction'
    };

    return await this.runBasicLoadTest(config);
  }

  /**
   * Burst test - high intensity short duration
   */
  public async runBurstTest(): Promise<LoadTestResult> {
    console.log('Starting Record Lock Burst Test...');

    const config: LoadTestConfiguration = {
      concurrencyLevel: 100,
      testDuration: 30000,  // 30 seconds
      rampUpTime: 2000,     // 2 seconds
      rampDownTime: 2000,   // 2 seconds
      targetThroughput: 500, // 500 operations per second total
      recordPool: [3001, 3002, 3003], // 3 test records (high contention)
      moduleCode: 'auditProcess'
    };

    return await this.runBasicLoadTest(config);
  }

  /**
   * Test lock contention with single record
   */
  public async runSingleRecordContentionTest(): Promise<LoadTestResult> {
    console.log('Starting Single Record Contention Test...');

    const config: LoadTestConfiguration = {
      concurrencyLevel: 50,
      testDuration: 120000,  // 2 minutes
      rampUpTime: 10000,     // 10 seconds
      rampDownTime: 10000,   // 10 seconds
      targetThroughput: 100, // 100 operations per second total
      recordPool: [4001],    // Single record for maximum contention
      moduleCode: 'nonconformance'
    };

    return await this.runBasicLoadTest(config);
  }

  /**
   * Test Redis pub/sub under load
   */
  public async runRedisPubSubLoadTest(): Promise<LoadTestResult> {
    const testName = 'RedisPubSubLoadTest';
    const startTime = Date.now();
    const errors: string[] = [];
    
    try {
      console.log('Starting Redis Pub/Sub Load Test...');

      const publisherCount = 10;
      const subscriberCount = 20;
      const messagesPerPublisher = 100;
      const channel = this.config.recordLock.redisChannel;

      // Create Redis connections
      const publishers: string[] = [];
      const subscribers: string[] = [];

      for (let i = 0; i < publisherCount; i++) {
        publishers.push(await this.redisUtils.createConnection());
      }

      for (let i = 0; i < subscriberCount; i++) {
        const connectionId = await this.redisUtils.createConnection();
        await this.redisUtils.subscribe(connectionId, channel);
        subscribers.push(connectionId);
      }

      let totalMessagesReceived = 0;
      const messagePromises: Promise<void>[] = [];

      // Set up message handlers
      subscribers.forEach(subscriberId => {
        this.redisUtils.setMessageHandler(subscriberId, (message) => {
          if (message.channel === channel) {
            totalMessagesReceived++;
          }
        });
      });

      // Start publishing messages concurrently
      const publishStartTime = Date.now();
      
      publishers.forEach((publisherId, index) => {
        for (let i = 0; i < messagesPerPublisher; i++) {
          const lockEvent: RecordLockEvent = {
            action: 'LOCK',
            recordId: 5000 + i,
            moduleCode: 'loadtest',
            userId: `publisher_${index}`,
            businessUnit: 'BU001',
            timestamp: new Date().toISOString()
          };

          messagePromises.push(
            this.redisUtils.publishRecordLockEvent(publisherId, lockEvent)
              .then(() => {}) // Convert to void promise
          );
        }
      });

      // Wait for all messages to be published
      await Promise.all(messagePromises);
      
      // Wait for message delivery
      await this.sleep(5000);

      // Clean up connections
      for (const publisherId of publishers) {
        await this.redisUtils.closeConnection(publisherId);
      }

      for (const subscriberId of subscribers) {
        await this.redisUtils.closeConnection(subscriberId);
      }

      const endTime = Date.now();
      const duration = endTime - startTime;
      const publishDuration = endTime - publishStartTime;
      
      const totalExpectedMessages = publisherCount * messagesPerPublisher * subscriberCount;
      const messageDeliveryRate = (totalMessagesReceived / totalExpectedMessages) * 100;

      const metrics: LoadTestMetrics = {
        totalOperations: publisherCount * messagesPerPublisher,
        successfulOperations: totalMessagesReceived,
        failedOperations: totalExpectedMessages - totalMessagesReceived,
        averageResponseTime: publishDuration / (publisherCount * messagesPerPublisher),
        maxResponseTime: publishDuration,
        minResponseTime: 0,
        throughput: (publisherCount * messagesPerPublisher) / (publishDuration / 1000),
        errorRate: ((totalExpectedMessages - totalMessagesReceived) / totalExpectedMessages) * 100,
        concurrencyLevel: publisherCount + subscriberCount,
        lockAcquisitionFailures: 0,
        lockTimeouts: 0,
        responseTimes: [],
        operationTypes: { acquire: 0, release: 0, check: publisherCount * messagesPerPublisher }
      };

      return {
        testName,
        configuration: {
          concurrencyLevel: publisherCount + subscriberCount,
          testDuration: duration,
          rampUpTime: 0,
          rampDownTime: 0,
          targetThroughput: 100,
          recordPool: [],
          moduleCode: 'loadtest'
        },
        metrics,
        success: messageDeliveryRate > 95, // Success if 95%+ messages delivered
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        configuration: {
          concurrencyLevel: 0,
          testDuration: 0,
          rampUpTime: 0,
          rampDownTime: 0,
          targetThroughput: 0,
          recordPool: [],
          moduleCode: 'loadtest'
        },
        metrics: {
          totalOperations: 0,
          successfulOperations: 0,
          failedOperations: 0,
          averageResponseTime: 0,
          maxResponseTime: 0,
          minResponseTime: 0,
          throughput: 0,
          errorRate: 100,
          concurrencyLevel: 0,
          lockAcquisitionFailures: 0,
          lockTimeouts: 0,
          responseTimes: [],
          operationTypes: { acquire: 0, release: 0, check: 0 }
        },
        success: false,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Run comprehensive load test suite
   */
  public async runComprehensiveLoadTests(): Promise<LoadTestResult[]> {
    const results: LoadTestResult[] = [];

    console.log('=== Starting Comprehensive Load Test Suite ===');

    try {
      // 1. Stress test with increasing concurrency
      const stressTestResults = await this.runStressTest();
      results.push(...stressTestResults);

      await this.sleep(10000); // 10 second break

      // 2. Endurance test
      const enduranceResult = await this.runEnduranceTest();
      results.push(enduranceResult);

      await this.sleep(10000); // 10 second break

      // 3. Burst test
      const burstResult = await this.runBurstTest();
      results.push(burstResult);

      await this.sleep(10000); // 10 second break

      // 4. Single record contention
      const contentionResult = await this.runSingleRecordContentionTest();
      results.push(contentionResult);

      await this.sleep(10000); // 10 second break

      // 5. Redis pub/sub load test
      const redisPubSubResult = await this.runRedisPubSubLoadTest();
      results.push(redisPubSubResult);

      // Generate summary
      this.generateLoadTestSummary(results);

      return results;

    } catch (error) {
      console.error('Error running comprehensive load tests:', error);
      throw error;
    }
  }

  private generateLoadTestSummary(results: LoadTestResult[]): void {
    console.log('\n=== Load Test Summary ===');
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed Tests: ${results.filter(r => r.success).length}`);
    console.log(`Failed Tests: ${results.filter(r => !r.success).length}`);

    const totalOperations = results.reduce((sum, r) => sum + r.metrics.totalOperations, 0);
    const avgThroughput = results.reduce((sum, r) => sum + r.metrics.throughput, 0) / results.length;
    const avgResponseTime = results.reduce((sum, r) => sum + r.metrics.averageResponseTime, 0) / results.length;
    const avgErrorRate = results.reduce((sum, r) => sum + r.metrics.errorRate, 0) / results.length;

    console.log(`Total Operations: ${totalOperations}`);
    console.log(`Average Throughput: ${avgThroughput.toFixed(2)} ops/sec`);
    console.log(`Average Response Time: ${avgResponseTime.toFixed(2)}ms`);
    console.log(`Average Error Rate: ${avgErrorRate.toFixed(2)}%`);

    console.log('\nDetailed Results:');
    results.forEach(result => {
      console.log(`- ${result.testName}: ${result.success ? 'PASS' : 'FAIL'} | ` +
                  `Throughput: ${result.metrics.throughput.toFixed(2)} ops/sec | ` +
                  `Error Rate: ${result.metrics.errorRate.toFixed(2)}%`);
    });
  }
}