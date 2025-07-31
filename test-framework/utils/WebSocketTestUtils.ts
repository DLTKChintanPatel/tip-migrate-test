import WebSocket from 'ws';
import { TestBase, TestUser } from './TestBase';
import { RecordLockEvent } from './RecordLockTestUtils';

export interface WebSocketTestConnection {
  id: string;
  socket: WebSocket;
  user: TestUser;
  connected: boolean;
  lastPingTime?: number;
  messageCount: number;
  subscriptions: string[];
}

export interface WebSocketMessage {
  type: 'LOCK_EVENT' | 'PING' | 'PONG' | 'SUBSCRIBE' | 'UNSUBSCRIBE' | 'ERROR';
  payload: any;
  timestamp: string;
  messageId?: string;
}

export interface WebSocketTestResult {
  connectionId: string;
  testName: string;
  success: boolean;
  latency?: number;
  messagesReceived: number;
  messagesSent: number;
  errors: string[];
  duration: number;
}

export class WebSocketTestUtils extends TestBase {
  private connections: Map<string, WebSocketTestConnection> = new Map();
  private messageHandlers: Map<string, (message: WebSocketMessage) => void> = new Map();

  constructor(environment: string = 'development') {
    super(environment);
  }

  /**
   * Creates a WebSocket connection for testing
   */
  public async createConnection(user: TestUser, subscriptions: string[] = []): Promise<string> {
    const connectionId = this.generateTestId();
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      try {
        const wsUrl = `${this.getEnvironmentConfig().webSocketUrl}?user=${user.username}&businessUnit=${user.businessUnit}`;
        const socket = new WebSocket(wsUrl);

        const connection: WebSocketTestConnection = {
          id: connectionId,
          socket,
          user,
          connected: false,
          messageCount: 0,
          subscriptions: [...subscriptions]
        };

        socket.on('open', async () => {
          connection.connected = true;
          this.connections.set(connectionId, connection);

          // Subscribe to channels
          for (const subscription of subscriptions) {
            await this.subscribe(connectionId, subscription);
          }

          const endTime = Date.now();
          await this.recordTestMetrics(`createWebSocketConnection`, startTime, endTime, 'PASS', {
            connectionId,
            user: user.username,
            subscriptions
          });

          resolve(connectionId);
        });

        socket.on('message', (data: WebSocket.Data) => {
          try {
            const message: WebSocketMessage = JSON.parse(data.toString());
            message.timestamp = new Date().toISOString();
            
            connection.messageCount++;
            
            // Handle message with registered handlers
            const handler = this.messageHandlers.get(connectionId);
            if (handler) {
              handler(message);
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        });

        socket.on('error', async (error) => {
          const endTime = Date.now();
          await this.recordTestMetrics(`createWebSocketConnection`, startTime, endTime, 'FAIL', {
            error: error.message
          });
          reject(error);
        });

        socket.on('close', () => {
          connection.connected = false;
          this.connections.delete(connectionId);
        });

      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Closes a WebSocket connection
   */
  public async closeConnection(connectionId: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();

    return new Promise((resolve) => {
      connection.socket.on('close', async () => {
        const endTime = Date.now();
        await this.recordTestMetrics(`closeWebSocketConnection`, startTime, endTime, 'PASS', {
          connectionId,
          messageCount: connection.messageCount
        });
        resolve();
      });

      connection.socket.close();
    });
  }

  /**
   * Subscribes to a channel/topic
   */
  public async subscribe(connectionId: string, channel: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const subscribeMessage: WebSocketMessage = {
      type: 'SUBSCRIBE',
      payload: { channel },
      timestamp: new Date().toISOString(),
      messageId: this.generateTestId()
    };

    connection.socket.send(JSON.stringify(subscribeMessage));
    connection.subscriptions.push(channel);
  }

  /**
   * Unsubscribes from a channel/topic
   */
  public async unsubscribe(connectionId: string, channel: string): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const unsubscribeMessage: WebSocketMessage = {
      type: 'UNSUBSCRIBE',
      payload: { channel },
      timestamp: new Date().toISOString(),
      messageId: this.generateTestId()
    };

    connection.socket.send(JSON.stringify(unsubscribeMessage));
    connection.subscriptions = connection.subscriptions.filter(s => s !== channel);
  }

  /**
   * Sends a message through WebSocket
   */
  public async sendMessage(connectionId: string, message: WebSocketMessage): Promise<void> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    if (!connection.connected) {
      throw new Error(`Connection ${connectionId} is not connected`);
    }

    message.timestamp = new Date().toISOString();
    message.messageId = message.messageId || this.generateTestId();

    connection.socket.send(JSON.stringify(message));
  }

  /**
   * Publishes a record lock event to test pub/sub functionality
   */
  public async publishRecordLockEvent(connectionId: string, event: RecordLockEvent): Promise<void> {
    const message: WebSocketMessage = {
      type: 'LOCK_EVENT',
      payload: event,
      timestamp: new Date().toISOString(),
      messageId: this.generateTestId()
    };

    await this.sendMessage(connectionId, message);
  }

  /**
   * Sets up a message handler for a connection
   */
  public setMessageHandler(connectionId: string, handler: (message: WebSocketMessage) => void): void {
    this.messageHandlers.set(connectionId, handler);
  }

  /**
   * Tests WebSocket connection latency
   */
  public async measureLatency(connectionId: string, iterations: number = 10): Promise<number[]> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const latencies: number[] = [];
    const pingPromises: Promise<number>[] = [];

    for (let i = 0; i < iterations; i++) {
      pingPromises.push(this.singlePingLatency(connectionId));
      await this.sleep(100); // Small delay between pings
    }

    const results = await Promise.all(pingPromises);
    return results;
  }

  private async singlePingLatency(connectionId: string): Promise<number> {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    const startTime = Date.now();
    const pingId = this.generateTestId();

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Ping timeout'));
      }, 5000);

      const originalHandler = this.messageHandlers.get(connectionId);
      this.messageHandlers.set(connectionId, (message: WebSocketMessage) => {
        if (message.type === 'PONG' && message.messageId === pingId) {
          clearTimeout(timeout);
          const latency = Date.now() - startTime;
          resolve(latency);
          
          // Restore original handler
          if (originalHandler) {
            this.messageHandlers.set(connectionId, originalHandler);
          }
        } else if (originalHandler) {
          originalHandler(message);
        }
      });

      const pingMessage: WebSocketMessage = {
        type: 'PING',
        payload: {},
        timestamp: new Date().toISOString(),
        messageId: pingId
      };

      connection.socket.send(JSON.stringify(pingMessage));
    });
  }

  /**
   * Tests WebSocket connection failure scenarios
   */
  public async testConnectionFailures(connectionId: string): Promise<WebSocketTestResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    let messagesReceived = 0;
    let messagesSent = 0;

    try {
      const connection = this.connections.get(connectionId);
      if (!connection) {
        throw new Error(`Connection ${connectionId} not found`);
      }

      // Test 1: Send messages to closed connection
      connection.socket.close();
      await this.sleep(1000);

      try {
        await this.sendMessage(connectionId, {
          type: 'PING',
          payload: {},
          timestamp: new Date().toISOString()
        });
        messagesSent++;
      } catch (error) {
        errors.push(`Failed to send to closed connection: ${error.message}`);
      }

      // Test 2: Attempt to reconnect
      try {
        const newConnectionId = await this.createConnection(connection.user, connection.subscriptions);
        await this.closeConnection(newConnectionId);
      } catch (error) {
        errors.push(`Failed to reconnect: ${error.message}`);
      }

      const endTime = Date.now();

      return {
        connectionId,
        testName: 'testConnectionFailures',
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
        connectionId,
        testName: 'testConnectionFailures',
        success: false,
        messagesReceived,
        messagesSent,
        errors,
        duration: endTime - startTime
      };
    }
  }

  /**
   * Tests concurrent WebSocket connections
   */
  public async testConcurrentConnections(users: TestUser[], subscriptions: string[] = []): Promise<WebSocketTestResult[]> {
    const connectionPromises = users.map(user => this.createConnection(user, subscriptions));
    
    try {
      const connectionIds = await Promise.all(connectionPromises);
      const results: WebSocketTestResult[] = [];

      // Test message broadcasting
      for (let i = 0; i < connectionIds.length; i++) {
        const connectionId = connectionIds[i];
        const startTime = Date.now();

        const testMessage: WebSocketMessage = {
          type: 'LOCK_EVENT',
          payload: { test: `message_${i}`, from: users[i].username },
          timestamp: new Date().toISOString()
        };

        await this.sendMessage(connectionId, testMessage);
        await this.sleep(100);

        const endTime = Date.now();
        results.push({
          connectionId,
          testName: 'concurrentConnectionTest',
          success: true,
          messagesReceived: 0,
          messagesSent: 1,
          errors: [],
          duration: endTime - startTime
        });
      }

      // Clean up connections
      for (const connectionId of connectionIds) {
        await this.closeConnection(connectionId);
      }

      return results;

    } catch (error) {
      throw new Error(`Concurrent connection test failed: ${error.message}`);
    }
  }

  /**
   * Gets connection statistics
   */
  public getConnectionStats(connectionId: string): {
    connected: boolean;
    messageCount: number;
    subscriptions: string[];
    uptime?: number;
  } | null {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      return null;
    }

    return {
      connected: connection.connected,
      messageCount: connection.messageCount,
      subscriptions: [...connection.subscriptions],
      uptime: connection.lastPingTime ? Date.now() - connection.lastPingTime : undefined
    };
  }

  /**
   * Cleanup all connections
   */
  public async cleanup(): Promise<void> {
    const connectionIds = Array.from(this.connections.keys());
    const closePromises = connectionIds.map(id => this.closeConnection(id));
    await Promise.all(closePromises);
    this.messageHandlers.clear();
  }
}