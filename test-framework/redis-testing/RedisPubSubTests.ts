import { TestBase, TestUser } from '../utils/TestBase';
import { RedisTestUtils, RedisMessage, RedisTestResult } from '../utils/RedisTestUtils';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';

export interface RedisPubSubTestScenario {
  name: string;
  publisherCount: number;
  subscriberCount: number;
  messageCount: number;
  channels: string[];
  testDuration: number;
  expectedBehavior: string;
}

export class RedisPubSubTests extends TestBase {
  private redisUtils: RedisTestUtils;
  private recordLockUtils: RecordLockTestUtils;

  constructor(environment: string = 'development') {
    super(environment);
    this.redisUtils = new RedisTestUtils(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
  }

  /**
   * Test basic Redis pub/sub functionality
   */
  public async testBasicPubSub(): Promise<RedisTestResult> {
    const testName = 'Basic Redis Pub/Sub';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const channel = 'test_channel';
      const testMessage = { test: 'basic_pubsub', timestamp: new Date().toISOString() };

      // Create publisher and subscriber connections
      const publisherConnection = await this.redisUtils.createConnection();
      const subscriberConnection = await this.redisUtils.createConnection();

      let messagesReceived = 0;
      this.redisUtils.setMessageHandler(subscriberConnection, (message: RedisMessage) => {
        if (message.channel === channel) {
          messagesReceived++;
        }
      });

      // Subscribe to channel
      await this.redisUtils.subscribe(subscriberConnection, channel);
      await this.sleep(500); // Wait for subscription

      // Publish message
      const subscriberCount = await this.redisUtils.publish(publisherConnection, channel, testMessage);
      
      if (subscriberCount !== 1) {
        errors.push(`Expected 1 subscriber, got ${subscriberCount}`);
      }

      await this.sleep(1000); // Wait for message delivery

      if (messagesReceived !== 1) {
        errors.push(`Expected 1 message received, got ${messagesReceived}`);
      }

      // Clean up
      await this.redisUtils.unsubscribe(subscriberConnection, channel);
      await this.redisUtils.closeConnection(publisherConnection);
      await this.redisUtils.closeConnection(subscriberConnection);

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished: 1,
        messagesReceived,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Test record lock event distribution via Redis
   */
  public async testRecordLockEventDistribution(): Promise<RedisTestResult> {
    const testName = 'Record Lock Event Distribution';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const lockChannel = this.config.recordLock.redisChannel;
      const recordId = 10001;
      const moduleCode = 'nonconformance';
      const user = this.getTestUser('user1');

      // Create WebSocket servers simulation (multiple subscribers)
      const serverCount = 3;
      const serverConnections: string[] = [];
      const receivedEvents: Map<string, RecordLockEvent[]> = new Map();

      for (let i = 0; i < serverCount; i++) {
        const connectionId = await this.redisUtils.createConnection();
        serverConnections.push(connectionId);
        receivedEvents.set(connectionId, []);

        this.redisUtils.setMessageHandler(connectionId, (message: RedisMessage) => {
          if (message.channel === lockChannel && message.parsedMessage) {
            receivedEvents.get(connectionId)!.push(message.parsedMessage);
          }
        });

        await this.redisUtils.subscribe(connectionId, lockChannel);
      }

      await this.sleep(1000); // Wait for subscriptions

      // Create publisher connection
      const publisherConnection = await this.redisUtils.createConnection();

      // Test sequence: LOCK -> REFRESH -> UNLOCK
      const lockEvents: RecordLockEvent[] = [
        this.recordLockUtils.createRecordLockEvent('LOCK', recordId, moduleCode, user),
        this.recordLockUtils.createRecordLockEvent('REFRESH', recordId, moduleCode, user),
        this.recordLockUtils.createRecordLockEvent('UNLOCK', recordId, moduleCode, user)
      ];

      let messagesPublished = 0;
      for (const event of lockEvents) {
        await this.redisUtils.publishRecordLockEvent(publisherConnection, event);
        messagesPublished++;
        await this.sleep(500); // Delay between events
      }

      await this.sleep(2000); // Wait for message propagation

      // Validate event distribution
      let totalMessagesReceived = 0;
      for (const [connectionId, events] of receivedEvents) {
        totalMessagesReceived += events.length;
        
        if (events.length !== lockEvents.length) {
          errors.push(`Server ${connectionId} received ${events.length} events, expected ${lockEvents.length}`);
        }

        // Validate event order
        for (let i = 0; i < events.length && i < lockEvents.length; i++) {
          if (events[i].action !== lockEvents[i].action) {
            errors.push(`Server ${connectionId} received wrong event order`);
            break;
          }
        }
      }

      // Clean up
      for (const connectionId of serverConnections) {
        await this.redisUtils.unsubscribe(connectionId, lockChannel);
        await this.redisUtils.closeConnection(connectionId);
      }
      await this.redisUtils.closeConnection(publisherConnection);

      const endTime = Date.now();
      const expectedMessages = messagesPublished * serverCount;

      return {
        testName,
        success: errors.length === 0 && totalMessagesReceived === expectedMessages,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived: totalMessagesReceived,
        errors,
        additionalData: {
          expectedMessages,
          serverCount,
          eventSequence: lockEvents.map(e => e.action)
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Test Redis failover and high availability
   */
  public async testRedisFailover(): Promise<RedisTestResult> {
    const testName = 'Redis Failover Test';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const channel = 'failover_test_channel';
      const connectionId = await this.redisUtils.createConnection();

      // Test connection failover scenarios
      const failoverResult = await this.redisUtils.testConnectionFailover(connectionId);
      
      if (!failoverResult.success) {
        errors.push(...failoverResult.errors);
      }

      await this.redisUtils.closeConnection(connectionId);

      const endTime = Date.now();

      return {
        testName,
        success: failoverResult.success,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Test multi-channel subscription and selective message routing
   */
  public async testMultiChannelRouting(): Promise<RedisTestResult> {
    const testName = 'Multi-Channel Message Routing';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      // Test different module channels
      const channels = [
        'lock_record_nonconformance',
        'lock_record_correctiveAction',
        'lock_record_auditProcess'
      ];

      const publisherConnection = await this.redisUtils.createConnection();
      
      // Create specialized subscribers for each channel
      const subscriberConnections: Map<string, string> = new Map();
      const channelMessages: Map<string, RecordLockEvent[]> = new Map();

      for (const channel of channels) {
        const connectionId = await this.redisUtils.createConnection();
        subscriberConnections.set(channel, connectionId);
        channelMessages.set(channel, []);

        this.redisUtils.setMessageHandler(connectionId, (message: RedisMessage) => {
          if (message.channel === channel && message.parsedMessage) {
            channelMessages.get(channel)!.push(message.parsedMessage);
          }
        });

        await this.redisUtils.subscribe(connectionId, channel);
      }

      await this.sleep(1000); // Wait for subscriptions

      // Send messages to specific channels
      let messagesPublished = 0;
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2'),
        this.getTestUser('user3')
      ];

      for (let i = 0; i < channels.length; i++) {
        const channel = channels[i];
        const moduleCode = channel.split('_')[2]; // Extract module code
        const user = users[i];
        const recordId = 11000 + i;

        const lockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
          'LOCK',
          recordId,
          moduleCode,
          user
        );

        // Publish to specific channel
        await this.redisUtils.publish(publisherConnection, channel, lockEvent);
        messagesPublished++;
        await this.sleep(200);
      }

      await this.sleep(2000); // Wait for message delivery

      // Validate selective routing
      let totalMessagesReceived = 0;
      for (const [channel, messages] of channelMessages) {
        totalMessagesReceived += messages.length;
        
        if (messages.length !== 1) {
          errors.push(`Channel ${channel} received ${messages.length} messages, expected 1`);
        }

        // Validate message content matches channel
        if (messages.length > 0) {
          const moduleCode = channel.split('_')[2];
          if (messages[0].moduleCode !== moduleCode) {
            errors.push(`Channel ${channel} received message for wrong module: ${messages[0].moduleCode}`);
          }
        }
      }

      // Test cross-channel isolation
      const wrongChannelMessages = Array.from(channelMessages.values())
        .flat()
        .filter(event => !channels.some(channel => channel.includes(event.moduleCode)));

      if (wrongChannelMessages.length > 0) {
        errors.push(`Found ${wrongChannelMessages.length} messages in wrong channels`);
      }

      // Clean up
      for (const [channel, connectionId] of subscriberConnections) {
        await this.redisUtils.unsubscribe(connectionId, channel);
        await this.redisUtils.closeConnection(connectionId);
      }
      await this.redisUtils.closeConnection(publisherConnection);

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && totalMessagesReceived === messagesPublished,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived: totalMessagesReceived,
        errors,
        additionalData: {
          channelCount: channels.length,
          messagesPerChannel: channelMessages
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Test Redis performance under high load
   */
  public async testRedisPerformanceLoad(): Promise<RedisTestResult> {
    const testName = 'Redis Performance Load Test';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const channel = this.config.recordLock.redisChannel;
      const messageCount = 10000;
      const concurrentPublishers = 5;
      const concurrentSubscribers = 10;

      // Create subscriber connections
      const subscriberConnections: string[] = [];
      let totalMessagesReceived = 0;

      for (let i = 0; i < concurrentSubscribers; i++) {
        const connectionId = await this.redisUtils.createConnection();
        subscriberConnections.push(connectionId);

        this.redisUtils.setMessageHandler(connectionId, (message: RedisMessage) => {
          if (message.channel === channel) {
            totalMessagesReceived++;
          }
        });

        await this.redisUtils.subscribe(connectionId, channel);
      }

      await this.sleep(1000); // Wait for subscriptions

      // Create publisher connections and send messages concurrently
      const publisherConnections: string[] = [];
      for (let i = 0; i < concurrentPublishers; i++) {
        publisherConnections.push(await this.redisUtils.createConnection());
      }

      const messagesPerPublisher = Math.floor(messageCount / concurrentPublishers);
      const publishPromises: Promise<void>[] = [];

      publisherConnections.forEach((connectionId, publisherIndex) => {
        publishPromises.push(
          (async () => {
            const user = this.getTestUser('user1');
            
            for (let i = 0; i < messagesPerPublisher; i++) {
              const recordId = 12000 + (publisherIndex * messagesPerPublisher) + i;
              const lockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
                'LOCK',
                recordId,
                'performanceTest',
                user
              );

              await this.redisUtils.publishRecordLockEvent(connectionId, lockEvent);
              
              // Small delay to avoid overwhelming Redis
              if (i % 100 === 0) {
                await this.sleep(10);
              }
            }
          })()
        );
      });

      const publishStartTime = Date.now();
      await Promise.all(publishPromises);
      const publishEndTime = Date.now();

      // Wait for message propagation
      await this.sleep(5000);

      const publishDuration = publishEndTime - publishStartTime;
      const messagesPublished = concurrentPublishers * messagesPerPublisher;
      const expectedMessages = messagesPublished * concurrentSubscribers;
      
      const publishThroughput = messagesPublished / (publishDuration / 1000);
      const messageDeliveryRate = (totalMessagesReceived / expectedMessages) * 100;

      if (messageDeliveryRate < 95) {
        errors.push(`Low message delivery rate: ${messageDeliveryRate.toFixed(2)}%`);
      }

      if (publishThroughput < 100) { // Should handle at least 100 messages/sec
        errors.push(`Low publish throughput: ${publishThroughput.toFixed(2)} msg/sec`);
      }

      // Clean up
      for (const connectionId of subscriberConnections) {
        await this.redisUtils.unsubscribe(connectionId, channel);
        await this.redisUtils.closeConnection(connectionId);
      }

      for (const connectionId of publisherConnections) {
        await this.redisUtils.closeConnection(connectionId);
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived: totalMessagesReceived,
        errors,
        additionalData: {
          publishThroughput,
          messageDeliveryRate,
          expectedMessages,
          concurrentPublishers,
          concurrentSubscribers,
          publishDuration
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Test Redis message ordering and consistency
   */
  public async testMessageOrderingConsistency(): Promise<RedisTestResult> {
    const testName = 'Redis Message Ordering Consistency';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const channel = this.config.recordLock.redisChannel;
      const recordId = 13001;
      const user = this.getTestUser('user1');

      const publisherConnection = await this.redisUtils.createConnection();
      const subscriberConnection = await this.redisUtils.createConnection();

      // Track message order
      const receivedMessages: RecordLockEvent[] = [];
      const expectedOrder: ('LOCK' | 'REFRESH' | 'UNLOCK')[] = [];

      this.redisUtils.setMessageHandler(subscriberConnection, (message: RedisMessage) => {
        if (message.channel === channel && message.parsedMessage) {
          receivedMessages.push(message.parsedMessage);
        }
      });

      await this.redisUtils.subscribe(subscriberConnection, channel);
      await this.sleep(500);

      // Send messages in specific order
      const actions: ('LOCK' | 'REFRESH' | 'UNLOCK')[] = ['LOCK', 'REFRESH', 'REFRESH', 'UNLOCK'];
      
      for (const action of actions) {
        const lockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
          action,
          recordId,
          'orderTest',
          user
        );

        await this.redisUtils.publishRecordLockEvent(publisherConnection, lockEvent);
        expectedOrder.push(action);
        await this.sleep(100); // Small delay to ensure ordering
      }

      await this.sleep(2000); // Wait for all messages

      // Validate message order
      if (receivedMessages.length !== expectedOrder.length) {
        errors.push(`Received ${receivedMessages.length} messages, expected ${expectedOrder.length}`);
      } else {
        for (let i = 0; i < receivedMessages.length; i++) {
          if (receivedMessages[i].action !== expectedOrder[i]) {
            errors.push(`Wrong message order at position ${i}: got ${receivedMessages[i].action}, expected ${expectedOrder[i]}`);
            break;
          }
        }
      }

      // Validate timestamps are in order
      for (let i = 1; i < receivedMessages.length; i++) {
        const prevTime = new Date(receivedMessages[i-1].timestamp).getTime();
        const currTime = new Date(receivedMessages[i].timestamp).getTime();
        
        if (currTime < prevTime) {
          errors.push(`Message timestamps out of order at position ${i}`);
          break;
        }
      }

      // Clean up
      await this.redisUtils.unsubscribe(subscriberConnection, channel);
      await this.redisUtils.closeConnection(publisherConnection);
      await this.redisUtils.closeConnection(subscriberConnection);

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished: expectedOrder.length,
        messagesReceived: receivedMessages.length,
        errors,
        additionalData: {
          expectedOrder,
          receivedOrder: receivedMessages.map(m => m.action),
          timestamps: receivedMessages.map(m => m.timestamp)
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Run comprehensive Redis pub/sub test suite
   */
  public async runComprehensiveRedisPubSubTests(): Promise<RedisTestResult[]> {
    const results: RedisTestResult[] = [];

    console.log('=== Starting Comprehensive Redis Pub/Sub Tests ===');

    try {
      // Test 1: Basic pub/sub functionality
      console.log('Running: Basic Redis Pub/Sub');
      results.push(await this.testBasicPubSub());

      // Test 2: Record lock event distribution
      console.log('Running: Record Lock Event Distribution');
      results.push(await this.testRecordLockEventDistribution());

      // Test 3: Redis failover
      console.log('Running: Redis Failover Test');
      results.push(await this.testRedisFailover());

      // Test 4: Multi-channel routing
      console.log('Running: Multi-Channel Message Routing');
      results.push(await this.testMultiChannelRouting());

      // Test 5: Performance load test
      console.log('Running: Redis Performance Load Test');
      results.push(await this.testRedisPerformanceLoad());

      // Test 6: Message ordering consistency
      console.log('Running: Redis Message Ordering Consistency');
      results.push(await this.testMessageOrderingConsistency());

      // Generate summary
      this.generateRedisPubSubTestSummary(results);

      return results;

    } catch (error) {
      console.error('Error running Redis pub/sub tests:', error);
      throw error;
    }
  }

  private generateRedisPubSubTestSummary(results: RedisTestResult[]): void {
    console.log('\n=== Redis Pub/Sub Test Summary ===');
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed Tests: ${results.filter(r => r.success).length}`);
    console.log(`Failed Tests: ${results.filter(r => !r.success).length}`);

    const totalPublished = results.reduce((sum, r) => sum + r.messagesPublished, 0);
    const totalReceived = results.reduce((sum, r) => sum + r.messagesReceived, 0);
    const avgDuration = results.reduce((sum, r) => sum + r.duration, 0) / results.length;

    console.log(`Total Messages Published: ${totalPublished}`);
    console.log(`Total Messages Received: ${totalReceived}`);
    console.log(`Overall Delivery Rate: ${((totalReceived / Math.max(totalPublished, 1)) * 100).toFixed(2)}%`);
    console.log(`Average Test Duration: ${avgDuration.toFixed(2)}ms`);

    console.log('\nDetailed Results:');
    results.forEach(result => {
      console.log(`- ${result.testName}: ${result.success ? 'PASS' : 'FAIL'} | ` +
                  `Duration: ${result.duration}ms | ` +
                  `Pub/Sub: ${result.messagesPublished}/${result.messagesReceived}`);
      
      if (result.errors.length > 0) {
        result.errors.forEach(error => {
          console.log(`  ERROR: ${error}`);
        });
      }
    });
  }

  /**
   * Cleanup resources
   */
  public async cleanup(): Promise<void> {
    await this.redisUtils.cleanup();
  }
}