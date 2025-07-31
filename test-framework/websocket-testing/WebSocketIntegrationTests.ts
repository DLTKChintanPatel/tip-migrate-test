import { TestBase, TestUser } from '../utils/TestBase';
import { WebSocketTestUtils, WebSocketMessage, WebSocketTestResult } from '../utils/WebSocketTestUtils';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';

export interface WebSocketTestScenario {
  name: string;
  description: string;
  connectionCount: number;
  testDuration: number;
  expectedBehavior: string;
}

export interface WebSocketFailureScenario {
  name: string;
  failureType: 'CONNECTION_DROP' | 'SERVER_RESTART' | 'NETWORK_LATENCY' | 'MESSAGE_CORRUPTION' | 'AUTH_FAILURE';
  description: string;
  recoveryTest: boolean;
}

export class WebSocketIntegrationTests extends TestBase {
  private webSocketUtils: WebSocketTestUtils;
  private recordLockUtils: RecordLockTestUtils;

  constructor(environment: string = 'development') {
    super(environment);
    this.webSocketUtils = new WebSocketTestUtils(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
  }

  /**
   * Test basic WebSocket connection establishment
   */
  public async testBasicConnection(): Promise<WebSocketTestResult> {
    const testName = 'Basic WebSocket Connection';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      const user = this.getTestUser('user1');
      const connectionId = await this.webSocketUtils.createConnection(user);

      // Test connection stats
      const stats = this.webSocketUtils.getConnectionStats(connectionId);
      if (!stats || !stats.connected) {
        errors.push('Connection not established properly');
      }

      // Close connection
      await this.webSocketUtils.closeConnection(connectionId);

      const endTime = Date.now();

      return {
        connectionId,
        testName,
        success: errors.length === 0,
        messagesReceived: 0,
        messagesSent: 0,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived: 0,
        messagesSent: 0,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Test WebSocket message broadcasting for record lock events
   */
  public async testRecordLockEventBroadcasting(): Promise<WebSocketTestResult> {
    const testName = 'Record Lock Event Broadcasting';
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesReceived = 0;
    let messagesSent = 0;

    try {
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2'),
        this.getTestUser('user3')
      ];

      const recordId = 6001;
      const moduleCode = 'nonconformance';
      const lockChannel = `${moduleCode}_${recordId}`;

      // Create connections for all users
      const connections: string[] = [];
      for (const user of users) {
        const connectionId = await this.webSocketUtils.createConnection(user, [lockChannel]);
        connections.push(connectionId);
      }

      // Set up message tracking
      const receivedMessages: Map<string, WebSocketMessage[]> = new Map();
      connections.forEach(connectionId => {
        receivedMessages.set(connectionId, []);
        
        this.webSocketUtils.setMessageHandler(connectionId, (message: WebSocketMessage) => {
          receivedMessages.get(connectionId)!.push(message);
          messagesReceived++;
        });
      });

      // User 1 acquires lock - should broadcast to all
      const lockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
        'LOCK',
        recordId,
        moduleCode,
        users[0]
      );

      await this.webSocketUtils.publishRecordLockEvent(connections[0], lockEvent);
      messagesSent++;

      await this.sleep(1000); // Wait for message propagation

      // User 2 tries to acquire lock - should broadcast conflict
      const conflictEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
        'LOCK',
        recordId,
        moduleCode,
        users[1]
      );

      await this.webSocketUtils.publishRecordLockEvent(connections[1], conflictEvent);
      messagesSent++;

      await this.sleep(1000); // Wait for message propagation

      // User 1 releases lock - should broadcast to all
      const unlockEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
        'UNLOCK',
        recordId,
        moduleCode,
        users[0]
      );

      await this.webSocketUtils.publishRecordLockEvent(connections[0], unlockEvent);
      messagesSent++;

      await this.sleep(1000); // Wait for message propagation

      // Validate message delivery
      const expectedMessages = messagesSent * connections.length;
      if (messagesReceived < expectedMessages * 0.9) { // Allow 10% tolerance
        errors.push(`Low message delivery rate: ${messagesReceived}/${expectedMessages}`);
      }

      // Clean up connections
      for (const connectionId of connections) {
        await this.webSocketUtils.closeConnection(connectionId);
      }

      const endTime = Date.now();

      return {
        connectionId: connections[0],
        testName,
        success: errors.length === 0,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Test WebSocket connection recovery after failure
   */
  public async testConnectionRecovery(): Promise<WebSocketTestResult> {
    const testName = 'WebSocket Connection Recovery';
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesReceived = 0;
    let messagesSent = 0;

    try {
      const user = this.getTestUser('user1');
      const recordId = 6002;
      const moduleCode = 'correctiveAction';
      const lockChannel = `${moduleCode}_${recordId}`;

      // Initial connection
      let connectionId = await this.webSocketUtils.createConnection(user, [lockChannel]);

      // Send initial message
      const initialMessage: WebSocketMessage = {
        type: 'PING',
        payload: { test: 'initial' },
        timestamp: new Date().toISOString()
      };

      await this.webSocketUtils.sendMessage(connectionId, initialMessage);
      messagesSent++;

      await this.sleep(1000);

      // Force connection failure simulation
      await this.webSocketUtils.closeConnection(connectionId);
      await this.sleep(2000); // Simulate downtime

      // Attempt reconnection
      try {
        connectionId = await this.webSocketUtils.createConnection(user, [lockChannel]);
        
        // Test message after reconnection
        const recoveryMessage: WebSocketMessage = {
          type: 'LOCK_EVENT',
          payload: { action: 'LOCK', recordId, moduleCode },
          timestamp: new Date().toISOString()
        };

        await this.webSocketUtils.sendMessage(connectionId, recoveryMessage);
        messagesSent++;

        // Measure latency after recovery
        const latencies = await this.webSocketUtils.measureLatency(connectionId, 5);
        const avgLatency = latencies.reduce((a, b) => a + b, 0) / latencies.length;

        if (avgLatency > 1000) { // If latency > 1s after recovery
          errors.push(`High latency after recovery: ${avgLatency}ms`);
        }

        await this.webSocketUtils.closeConnection(connectionId);

      } catch (reconnectError) {
        errors.push(`Failed to reconnect: ${reconnectError.message}`);
      }

      const endTime = Date.now();

      return {
        connectionId,
        testName,
        success: errors.length === 0,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Test WebSocket connection with high message throughput
   */
  public async testHighThroughputMessaging(): Promise<WebSocketTestResult> {
    const testName = 'High Throughput WebSocket Messaging';
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesReceived = 0;
    let messagesSent = 0;

    try {
      const user = this.getTestUser('user1');
      const connectionId = await this.webSocketUtils.createConnection(user);

      // Set up message handler
      this.webSocketUtils.setMessageHandler(connectionId, (message: WebSocketMessage) => {
        messagesReceived++;
      });

      // Send burst of messages
      const messageCount = 1000;
      const sendPromises: Promise<void>[] = [];

      for (let i = 0; i < messageCount; i++) {
        const message: WebSocketMessage = {
          type: 'LOCK_EVENT',
          payload: { 
            action: 'REFRESH',
            recordId: 7000 + (i % 100),
            messageNumber: i,
            timestamp: new Date().toISOString()
          },
          timestamp: new Date().toISOString()
        };

        sendPromises.push(this.webSocketUtils.sendMessage(connectionId, message));
        messagesSent++;
      }

      await Promise.all(sendPromises);
      
      // Wait for message processing
      await this.sleep(5000);

      // Check message delivery rate
      const deliveryRate = (messagesReceived / messagesSent) * 100;
      if (deliveryRate < 95) {
        errors.push(`Low message delivery rate: ${deliveryRate.toFixed(2)}%`);
      }

      await this.webSocketUtils.closeConnection(connectionId);

      const endTime = Date.now();
      const throughput = messagesSent / ((endTime - startTime) / 1000);

      return {
        connectionId,
        testName,
        success: errors.length === 0,
        messagesReceived,
        messagesSent,
        latency: throughput,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Test WebSocket subscription management
   */
  public async testSubscriptionManagement(): Promise<WebSocketTestResult> {
    const testName = 'WebSocket Subscription Management';
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesReceived = 0;
    let messagesSent = 0;

    try {
      const user = this.getTestUser('user1');
      const channels = ['nonconformance_8001', 'correctiveAction_8002', 'auditProcess_8003'];
      
      const connectionId = await this.webSocketUtils.createConnection(user);

      // Track messages per channel
      const channelMessages: Map<string, number> = new Map();
      channels.forEach(channel => channelMessages.set(channel, 0));

      this.webSocketUtils.setMessageHandler(connectionId, (message: WebSocketMessage) => {
        messagesReceived++;
        const payload = message.payload;
        if (payload && payload.channel) {
          const count = channelMessages.get(payload.channel) || 0;
          channelMessages.set(payload.channel, count + 1);
        }
      });

      // Subscribe to channels dynamically
      for (const channel of channels) {
        await this.webSocketUtils.subscribe(connectionId, channel);
        await this.sleep(200);
      }

      // Send test messages to each channel
      for (const channel of channels) {
        const message: WebSocketMessage = {
          type: 'LOCK_EVENT',
          payload: { 
            channel,
            action: 'LOCK',
            recordId: parseInt(channel.split('_')[1]),
            test: true
          },
          timestamp: new Date().toISOString()
        };

        await this.webSocketUtils.sendMessage(connectionId, message);
        messagesSent++;
        await this.sleep(100);
      }

      await this.sleep(1000);

      // Unsubscribe from middle channel
      await this.webSocketUtils.unsubscribe(connectionId, channels[1]);
      await this.sleep(200);

      // Send messages again
      for (const channel of channels) {
        const message: WebSocketMessage = {
          type: 'LOCK_EVENT',
          payload: { 
            channel,
            action: 'UNLOCK',
            recordId: parseInt(channel.split('_')[1]),
            test: true,
            round: 2
          },
          timestamp: new Date().toISOString()
        };

        await this.webSocketUtils.sendMessage(connectionId, message);
        messagesSent++;
        await this.sleep(100);
      }

      await this.sleep(1000);

      // Verify subscription behavior
      const unsubscribedChannel = channels[1];
      const unsubscribedMessages = channelMessages.get(unsubscribedChannel) || 0;
      
      if (unsubscribedMessages > 1) { // Should only receive first message
        errors.push(`Received messages on unsubscribed channel: ${unsubscribedChannel}`);
      }

      await this.webSocketUtils.closeConnection(connectionId);

      const endTime = Date.now();

      return {
        connectionId,
        testName,
        success: errors.length === 0,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Test WebSocket authentication and authorization
   */
  public async testWebSocketAuthentication(): Promise<WebSocketTestResult> {
    const testName = 'WebSocket Authentication';
    const startTime = Date.now();
    const errors: string[] = [];

    try {
      // Test 1: Valid user connection
      const validUser = this.getTestUser('user1');
      const validConnectionId = await this.webSocketUtils.createConnection(validUser);
      
      const validStats = this.webSocketUtils.getConnectionStats(validConnectionId);
      if (!validStats || !validStats.connected) {
        errors.push('Valid user connection failed');
      }

      await this.webSocketUtils.closeConnection(validConnectionId);

      // Test 2: Invalid user connection (should fail)
      const invalidUser: TestUser = {
        username: 'invalid_user',
        password: 'wrong_password',
        role: 'UNKNOWN',
        businessUnit: 'INVALID'
      };

      try {
        const invalidConnectionId = await this.webSocketUtils.createConnection(invalidUser);
        errors.push('Invalid user connection should have failed');
        await this.webSocketUtils.closeConnection(invalidConnectionId);
      } catch (error) {
        // Expected behavior - invalid user should not connect
      }

      // Test 3: Cross-business unit access restrictions
      const user1 = this.getTestUser('user1'); // BU001
      const user3 = this.getTestUser('user3'); // BU002
      
      const bu1Channel = 'nonconformance_9001_BU001';
      const bu2Channel = 'nonconformance_9001_BU002';

      const connection1 = await this.webSocketUtils.createConnection(user1, [bu1Channel]);
      const connection3 = await this.webSocketUtils.createConnection(user3, [bu2Channel]);

      // User 1 should not receive messages for BU002 records
      let crossBUMessagesReceived = 0;
      this.webSocketUtils.setMessageHandler(connection1, (message: WebSocketMessage) => {
        if (message.payload && message.payload.businessUnit === 'BU002') {
          crossBUMessagesReceived++;
        }
      });

      // Send message to BU002 channel from User 3
      const testMessage: WebSocketMessage = {
        type: 'LOCK_EVENT',
        payload: { 
          action: 'LOCK',
          recordId: 9001,
          moduleCode: 'nonconformance',
          businessUnit: 'BU002'
        },
        timestamp: new Date().toISOString()
      };

      await this.webSocketUtils.sendMessage(connection3, testMessage);
      await this.sleep(1000);

      if (crossBUMessagesReceived > 0) {
        errors.push('Cross-business unit message received inappropriately');
      }

      await this.webSocketUtils.closeConnection(connection1);
      await this.webSocketUtils.closeConnection(connection3);

      const endTime = Date.now();

      return {
        connectionId: validConnectionId,
        testName,
        success: errors.length === 0,
        messagesReceived: 0,
        messagesSent: 1,
        errors,
        duration: endTime - startTime
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        connectionId: 'failed',
        testName,
        success: false,
        messagesReceived: 0,
        messagesSent: 0,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Run comprehensive WebSocket integration test suite
   */
  public async runComprehensiveWebSocketTests(): Promise<WebSocketTestResult[]> {
    const results: WebSocketTestResult[] = [];

    console.log('=== Starting Comprehensive WebSocket Tests ===');

    try {
      // Test 1: Basic connection
      console.log('Running: Basic WebSocket Connection');
      results.push(await this.testBasicConnection());

      // Test 2: Record lock event broadcasting
      console.log('Running: Record Lock Event Broadcasting');
      results.push(await this.testRecordLockEventBroadcasting());

      // Test 3: Connection recovery
      console.log('Running: WebSocket Connection Recovery');
      results.push(await this.testConnectionRecovery());

      // Test 4: High throughput messaging
      console.log('Running: High Throughput WebSocket Messaging');
      results.push(await this.testHighThroughputMessaging());

      // Test 5: Subscription management
      console.log('Running: WebSocket Subscription Management');
      results.push(await this.testSubscriptionManagement());

      // Test 6: Authentication and authorization
      console.log('Running: WebSocket Authentication');
      results.push(await this.testWebSocketAuthentication());

      // Generate summary
      this.generateWebSocketTestSummary(results);

      return results;

    } catch (error) {
      console.error('Error running WebSocket integration tests:', error);
      throw error;
    }
  }

  private generateWebSocketTestSummary(results: WebSocketTestResult[]): void {
    console.log('\n=== WebSocket Test Summary ===');
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed Tests: ${results.filter(r => r.success).length}`);
    console.log(`Failed Tests: ${results.filter(r => !r.success).length}`);

    const totalMessages = results.reduce((sum, r) => sum + r.messagesReceived + r.messagesSent, 0);
    const avgDuration = results.reduce((sum, r) => sum + r.duration, 0) / results.length;

    console.log(`Total Messages Processed: ${totalMessages}`);
    console.log(`Average Test Duration: ${avgDuration.toFixed(2)}ms`);

    console.log('\nDetailed Results:');
    results.forEach(result => {
      console.log(`- ${result.testName}: ${result.success ? 'PASS' : 'FAIL'} | ` +
                  `Duration: ${result.duration}ms | ` +
                  `Messages: ${result.messagesReceived + result.messagesSent}`);
      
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
    await this.webSocketUtils.cleanup();
  }
}