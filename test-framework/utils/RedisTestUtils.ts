import Redis from 'ioredis';
import { TestBase } from './TestBase';
import { RecordLockEvent } from './RecordLockTestUtils';

export interface RedisConnection {
  id: string;
  client: Redis;
  subscriberClient: Redis;
  connected: boolean;
  subscriptions: Set<string>;
  messageCount: number;
}

export interface RedisMessage {
  channel: string;
  message: string;
  timestamp: string;
  parsedMessage?: any;
}

export interface RedisTestResult {
  testName: string;
  success: boolean;
  duration: number;
  messagesPublished: number;
  messagesReceived: number;
  latency?: number;
  errors: string[];
  additionalData?: any;
}

export class RedisTestUtils extends TestBase {
  private connections: Map<string, RedisConnection> = new Map();
  private messageHandlers: Map<string, (message: RedisMessage) => void> = new Map();

  constructor(environment: string = 'development') {
    super(environment);
  }

  /**
   * Creates a Redis connection for testing
   */
  public async createConnection(): Promise<string> {
    const connectionId = this.generateTestId();
    const startTime = Date.now();

    try {
      const redisConfig = this.parseRedisUrl(this.getEnvironmentConfig().redisUrl);
      
      const client = new Redis({
        host: redisConfig.host,
        port: redisConfig.port,
        db: redisConfig.db || 0,
        retryDelayOnFailover: 100,
        enableReadyCheck: true,
        maxRetriesPerRequest: 3
      });

      const subscriberClient = new Redis({
        host: redisConfig.host,
        port: redisConfig.port,
        db: redisConfig.db || 0,
        retryDelayOnFailover: 100,
        enableReadyCheck: true,
        maxRetriesPerRequest: 3
      });

      const connection: RedisConnection = {
        id: connectionId,
        client,
        subscriberClient,
        connected: false,
        subscriptions: new Set(),
        messageCount: 0
      };

      // Set up event handlers
      client.on('connect', async () => {
        connection.connected = true;
        this.connections.set(connectionId, connection);

        const endTime = Date.now();
        await this.recordTestMetrics(`createRedisConnection`, startTime, endTime, 'PASS', {
          connectionId,
          host: redisConfig.host,
          port: redisConfig.port
        });
      });

      client.on('error', async (error) => {
        const endTime = Date.now();
        await this.recordTestMetrics(`createRedisConnection`, startTime, endTime, 'FAIL', {
          error: error.message
        });
      });

      // Set up message handling for subscriber
      subscriberClient.on('message', (channel: string, message: string) => {
        const redisMessage: RedisMessage = {
          channel,
          message,
          timestamp: new Date().toISOString()
        };

        try {
          redisMessage.parsedMessage = JSON.parse(message);
        } catch (error) {
          // Message is not JSON, keep as string
        }

        connection.messageCount++;

        const handler = this.messageHandlers.get(connectionId);
        if (handler) {
          handler(redisMessage);
        }
      });

      return connectionId;

    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`createRedisConnection`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Closes a Redis connection
   */
  public async closeConnection(connectionId: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();

    try {
      await connection.client.quit();
      await connection.subscriberClient.quit();
      
      this.connections.delete(connectionId);
      this.messageHandlers.delete(connectionId);

      const endTime = Date.now();
      await this.recordTestMetrics(`closeRedisConnection`, startTime, endTime, 'PASS', {
        connectionId,
        messageCount: connection.messageCount
      });

    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`closeRedisConnection`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Subscribes to a Redis channel
   */
  public async subscribe(connectionId: string, channel: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();

    try {
      await connection.subscriberClient.subscribe(channel);
      connection.subscriptions.add(channel);

      const endTime = Date.now();
      await this.recordTestMetrics(`redisSubscribe`, startTime, endTime, 'PASS', {
        connectionId,
        channel
      });

    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`redisSubscribe`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Unsubscribes from a Redis channel
   */
  public async unsubscribe(connectionId: string, channel: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();

    try {
      await connection.subscriberClient.unsubscribe(channel);
      connection.subscriptions.delete(channel);

      const endTime = Date.now();
      await this.recordTestMetrics(`redisUnsubscribe`, startTime, endTime, 'PASS', {
        connectionId,
        channel
      });

    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`redisUnsubscribe`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Publishes a message to a Redis channel
   */
  public async publish(connectionId: string, channel: string, message: any): Promise<number> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();

    try {
      const messageString = typeof message === 'string' ? message : JSON.stringify(message);
      const subscriberCount = await connection.client.publish(channel, messageString);

      const endTime = Date.now();
      await this.recordTestMetrics(`redisPublish`, startTime, endTime, 'PASS', {
        connectionId,
        channel,
        subscriberCount,
        messageLength: messageString.length
      });

      return subscriberCount;

    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`redisPublish`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Publishes a record lock event to the lock_record channel
   */
  public async publishRecordLockEvent(connectionId: string, event: RecordLockEvent): Promise<number> {
    const channel = this.config.recordLock.redisChannel;
    return await this.publish(connectionId, channel, event);
  }

  /**
   * Sets up a message handler for a connection
   */
  public setMessageHandler(connectionId: string, handler: (message: RedisMessage) => void): void {
    this.messageHandlers.set(connectionId, handler);
  }

  /**
   * Tests Redis pub/sub message delivery
   */
  public async testMessageDelivery(publisherConnectionId: string, subscriberConnectionIds: string[], channel: string, messageCount: number = 10): Promise<RedisTestResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesPublished = 0;
    let messagesReceived = 0;

    try {
      // Set up message tracking
      const receivedMessages: Map<string, RedisMessage[]> = new Map();
      
      for (const subscriberId of subscriberConnectionIds) {
        receivedMessages.set(subscriberId, []);
        
        this.setMessageHandler(subscriberId, (message: RedisMessage) => {
          if (message.channel === channel) {
            receivedMessages.get(subscriberId)!.push(message);
          }
        });

        await this.subscribe(subscriberId, channel);
      }

      // Wait for subscriptions to be established
      await this.sleep(500);

      // Publish messages
      for (let i = 0; i < messageCount; i++) {
        const testMessage = {
          messageId: i,
          timestamp: new Date().toISOString(),
          content: `Test message ${i}`,
          testRun: this.generateTestId()
        };

        await this.publish(publisherConnectionId, channel, testMessage);
        messagesPublished++;
        
        await this.sleep(100); // Small delay between messages
      }

      // Wait for message delivery
      await this.sleep(1000);

      // Count received messages
      for (const messages of receivedMessages.values()) {
        messagesReceived += messages.length;
      }

      // Validate message delivery
      const expectedMessages = messageCount * subscriberConnectionIds.length;
      if (messagesReceived !== expectedMessages) {
        errors.push(`Expected ${expectedMessages} messages, received ${messagesReceived}`);
      }

      // Clean up subscriptions
      for (const subscriberId of subscriberConnectionIds) {
        await this.unsubscribe(subscriberId, channel);
      }

      const endTime = Date.now();

      return {
        testName: 'testMessageDelivery',
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived,
        errors,
        additionalData: {
          expectedMessages,
          subscriberCount: subscriberConnectionIds.length,
          receivedBySubscriber: Array.from(receivedMessages.entries()).map(([id, messages]) => ({
            subscriberId: id,
            messageCount: messages.length
          }))
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName: 'testMessageDelivery',
        success: false,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived,
        errors
      };
    }
  }

  /**
   * Tests Redis pub/sub latency
   */
  public async testPubSubLatency(publisherConnectionId: string, subscriberConnectionId: string, channel: string, iterations: number = 100): Promise<RedisTestResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    const latencies: number[] = [];
    let messagesPublished = 0;
    let messagesReceived = 0;

    try {
      await this.subscribe(subscriberConnectionId, channel);
      await this.sleep(500); // Wait for subscription

      const pendingMessages = new Map<string, number>();

      this.setMessageHandler(subscriberConnectionId, (message: RedisMessage) => {
        if (message.channel === channel && message.parsedMessage?.latencyTest) {
          const messageId = message.parsedMessage.messageId;
          const sendTime = pendingMessages.get(messageId);
          
          if (sendTime) {
            const latency = Date.now() - sendTime;
            latencies.push(latency);
            pendingMessages.delete(messageId);
            messagesReceived++;
          }
        }
      });

      // Send test messages
      for (let i = 0; i < iterations; i++) {
        const messageId = `latency_test_${i}`;
        const sendTime = Date.now();
        
        pendingMessages.set(messageId, sendTime);

        const testMessage = {
          messageId,
          latencyTest: true,
          sendTime,
          iteration: i
        };

        await this.publish(publisherConnectionId, channel, testMessage);
        messagesPublished++;
        
        await this.sleep(50); // Small delay between messages
      }

      // Wait for all responses
      const timeout = 30000; // 30 seconds
      const pollInterval = 100;
      let waitTime = 0;

      while (pendingMessages.size > 0 && waitTime < timeout) {
        await this.sleep(pollInterval);
        waitTime += pollInterval;
      }

      if (pendingMessages.size > 0) {
        errors.push(`${pendingMessages.size} messages did not receive responses`);
      }

      await this.unsubscribe(subscriberConnectionId, channel);

      const endTime = Date.now();
      const averageLatency = latencies.length > 0 ? latencies.reduce((a, b) => a + b, 0) / latencies.length : 0;
      const maxLatency = latencies.length > 0 ? Math.max(...latencies) : 0;
      const minLatency = latencies.length > 0 ? Math.min(...latencies) : 0;

      return {
        testName: 'testPubSubLatency',
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived,
        latency: averageLatency,
        errors,
        additionalData: {
          latencies,
          averageLatency,
          maxLatency,
          minLatency,
          lostMessages: pendingMessages.size
        }
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName: 'testPubSubLatency',
        success: false,
        duration: endTime - startTime,
        messagesPublished,
        messagesReceived,
        errors
      };
    }
  }

  /**
   * Tests Redis connection failover scenarios
   */
  public async testConnectionFailover(connectionId: string): Promise<RedisTestResult> {
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const connection = this.connections.get(connectionId);
      if (!connection) {
        throw new Error(`Connection ${connectionId} not found`);
      }

      // Test basic operations before failure
      await connection.client.set('test_key', 'test_value');
      const value = await connection.client.get('test_key');
      
      if (value !== 'test_value') {
        errors.push('Basic Redis operations failed before failover test');
      }

      // Simulate connection issues by disconnecting
      connection.client.disconnect();
      await this.sleep(1000);

      // Attempt operations on disconnected client
      try {
        await connection.client.set('test_key_2', 'test_value_2');
        errors.push('Expected operation to fail on disconnected client');
      } catch (error) {
        // This is expected
      }

      // Reconnect and test recovery
      await connection.client.connect();
      await this.sleep(1000);

      const recoveredValue = await connection.client.get('test_key');
      if (recoveredValue !== 'test_value') {
        errors.push('Data lost after reconnection');
      }

      // Clean up
      await connection.client.del('test_key');

      const endTime = Date.now();

      return {
        testName: 'testConnectionFailover',
        success: errors.length === 0,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName: 'testConnectionFailover',
        success: false,
        duration: endTime - startTime,
        messagesPublished: 0,
        messagesReceived: 0,
        errors
      };
    }
  }

  /**
   * Gets connection statistics
   */
  public getConnectionStats(connectionId: string): {
    connected: boolean;
    subscriptions: string[];
    messageCount: number;
  } | null {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      return null;
    }

    return {
      connected: connection.connected,
      subscriptions: Array.from(connection.subscriptions),
      messageCount: connection.messageCount
    };
  }

  /**
   * Cleanup all connections
   */
  public async cleanup(): Promise<void> {
    const connectionIds = Array.from(this.connections.keys());
    const closePromises = connectionIds.map(id => this.closeConnection(id));
    await Promise.allSettled(closePromises); // Use allSettled to avoid failing on connection errors
    this.messageHandlers.clear();
  }

  /**
   * Parses Redis URL
   */
  private parseRedisUrl(url: string): { host: string; port: number; db?: number } {
    // Simple URL parsing for redis://host:port/db format
    const match = url.match(/redis:\/\/([^:]+):(\d+)(?:\/(\d+))?/);
    if (!match) {
      throw new Error(`Invalid Redis URL format: ${url}`);
    }

    return {
      host: match[1],
      port: parseInt(match[2]),
      db: match[3] ? parseInt(match[3]) : 0
    };
  }
}