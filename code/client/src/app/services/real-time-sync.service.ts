import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, timer, throwError } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { retryWhen, delay, take, concatMap, catchError } from 'rxjs/operators';
import * as Stomp from 'stompjs';

export interface SyncMessage {
  messageId: string;
  recordId: string;
  recordType: string;
  operation: SyncOperation;
  userId: string;
  sessionId: string;
  timestamp: Date;
  sequenceNumber?: number;
  version?: number;
  data?: any;
  previousVersion?: number;
  conflictResolutionStrategy?: ConflictResolutionStrategy;
  priority?: MessagePriority;
  retryCount?: number;
  checksum?: string;
}

export enum SyncOperation {
  LOCK_ACQUIRE = 'LOCK_ACQUIRE',
  LOCK_RELEASE = 'LOCK_RELEASE',
  RECORD_UPDATE = 'RECORD_UPDATE',
  RECORD_DELETE = 'RECORD_DELETE',
  HEARTBEAT = 'HEARTBEAT',
  CONFLICT_RESOLUTION = 'CONFLICT_RESOLUTION',
  SESSION_START = 'SESSION_START',
  SESSION_END = 'SESSION_END',
  FORCE_REFRESH = 'FORCE_REFRESH'
}

export enum ConflictResolutionStrategy {
  LAST_WRITE_WINS = 'LAST_WRITE_WINS',
  FIRST_WRITE_WINS = 'FIRST_WRITE_WINS',
  MERGE_STRATEGY = 'MERGE_STRATEGY',
  USER_DECISION_REQUIRED = 'USER_DECISION_REQUIRED',
  VERSION_BASED = 'VERSION_BASED'
}

export enum MessagePriority {
  HIGH = 'HIGH',
  NORMAL = 'NORMAL',
  LOW = 'LOW'
}

export enum ConnectionStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  RECONNECTING = 'RECONNECTING',
  ERROR = 'ERROR'
}

export interface BufferedMessage {
  message: SyncMessage;
  timestamp: Date;
  attempts: number;
  nextRetry?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class RealTimeSyncService {
  private stompClient: Stomp.Client | null = null;
  private connectionStatus$ = new BehaviorSubject<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  private messageBuffer: BufferedMessage[] = [];
  private pendingAcknowledgments = new Map<string, SyncMessage>();
  private messageSubscriptions = new Map<string, Subject<SyncMessage>>();
  private heartbeatInterval: any;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private maxBufferSize = 1000;
  private ackTimeout = 30000; // 30 seconds
  private heartbeatIntervalMs = 30000; // 30 seconds

  // Configuration
  private serverUrl = '/sync';
  private sessionId: string;
  private userId: string;
  private connectionId: string;

  constructor() {
    this.sessionId = this.generateId();
    this.connectionId = this.generateId();
    
    // Start periodic buffer processing
    this.startBufferProcessing();
    
    // Start acknowledgment timeout checking
    this.startAckTimeoutChecking();
  }

  /**
   * Initialize connection to sync server
   */
  public async connect(userId: string): Promise<void> {
    this.userId = userId;
    this.connectionStatus$.next(ConnectionStatus.CONNECTING);

    return new Promise((resolve, reject) => {
      try {
        // Initialize STOMP client
        this.stompClient = Stomp.over(() => new WebSocket(`ws://${window.location.host}${this.serverUrl}`));
        
        // Configure STOMP
        this.stompClient.heartbeat.outgoing = this.heartbeatIntervalMs;
        this.stompClient.heartbeat.incoming = 0;
        
        // Connect
        this.stompClient.connect(
          {
            'user-id': this.userId,
            'session-id': this.sessionId,
            'connection-id': this.connectionId
          },
          (frame) => this.onConnect(frame, resolve),
          (error) => this.onError(error, reject)
        );
        
      } catch (error) {
        this.onError(error, reject);
      }
    });
  }

  /**
   * Disconnect from sync server
   */
  public disconnect(): void {
    if (this.stompClient && this.stompClient.connected) {
      this.sendMessage({
        messageId: this.generateId(),
        recordId: '',
        recordType: 'session',
        operation: SyncOperation.SESSION_END,
        userId: this.userId,
        sessionId: this.sessionId,
        timestamp: new Date()
      });
      
      this.stompClient.disconnect(() => {
        this.connectionStatus$.next(ConnectionStatus.DISCONNECTED);
      });
    }
    
    this.stopHeartbeat();
    this.clearBuffers();
  }

  /**
   * Send sync message
   */
  public sendMessage(message: SyncMessage): void {
    // Set default values
    message.messageId = message.messageId || this.generateId();
    message.timestamp = message.timestamp || new Date();
    message.userId = message.userId || this.userId;
    message.sessionId = message.sessionId || this.sessionId;
    message.priority = message.priority || MessagePriority.NORMAL;
    message.retryCount = message.retryCount || 0;

    if (this.isConnected()) {
      this.doSendMessage(message);
    } else {
      this.bufferMessage(message);
    }
  }

  /**
   * Subscribe to messages for a specific record
   */
  public subscribeToRecord(recordId: string, recordType: string): Observable<SyncMessage> {
    const channelKey = `${recordType}_${recordId}`;
    
    if (!this.messageSubscriptions.has(channelKey)) {
      const subject = new Subject<SyncMessage>();
      this.messageSubscriptions.set(channelKey, subject);
      
      if (this.isConnected()) {
        this.stompClient!.subscribe(`/topic/sync_${channelKey}`, (message) => {
          const syncMessage = JSON.parse(message.body) as SyncMessage;
          subject.next(syncMessage);
        });
      }
    }
    
    return this.messageSubscriptions.get(channelKey)!.asObservable();
  }

  /**
   * Acknowledge message receipt
   */
  public acknowledgeMessage(messageId: string): void {
    if (this.pendingAcknowledgments.has(messageId)) {
      this.pendingAcknowledgments.delete(messageId);
      
      if (this.isConnected()) {
        this.stompClient!.send('/app/acknowledge', {}, JSON.stringify({
          messageId: messageId,
          connectionId: this.connectionId
        }));
      }
    }
  }

  /**
   * Get connection status observable
   */
  public getConnectionStatus(): Observable<ConnectionStatus> {
    return this.connectionStatus$.asObservable();
  }

  /**
   * Check if currently connected
   */
  public isConnected(): boolean {
    return this.stompClient !== null && this.stompClient.connected;
  }

  /**
   * Get buffered message count
   */
  public getBufferedMessageCount(): number {
    return this.messageBuffer.length;
  }

  /**
   * Get pending acknowledgment count
   */
  public getPendingAckCount(): number {
    return this.pendingAcknowledgments.size;
  }

  /**
   * Force flush buffer (send all buffered messages)
   */
  public flushBuffer(): void {
    if (this.isConnected()) {
      const messagesToSend = [...this.messageBuffer];
      this.messageBuffer = [];
      
      messagesToSend.forEach(bufferedMsg => {
        this.doSendMessage(bufferedMsg.message);
      });
    }
  }

  /**
   * Clear all buffers and reset state
   */
  public clearBuffers(): void {
    this.messageBuffer = [];
    this.pendingAcknowledgments.clear();
    this.messageSubscriptions.forEach(subject => subject.complete());
    this.messageSubscriptions.clear();
  }

  // Private methods
  private onConnect(frame: any, resolve: () => void): void {
    console.log('Connected to sync server:', frame);
    this.connectionStatus$.next(ConnectionStatus.CONNECTED);
    this.reconnectAttempts = 0;
    
    // Subscribe to user-specific queue
    this.stompClient!.subscribe(`/user/queue/sync`, (message) => {
      this.handleIncomingMessage(JSON.parse(message.body));
    });
    
    // Subscribe to global sync events
    this.stompClient!.subscribe('/topic/sync/global', (message) => {
      this.handleGlobalMessage(JSON.parse(message.body));
    });
    
    // Send session start message
    this.sendMessage({
      messageId: this.generateId(),
      recordId: '',
      recordType: 'session',
      operation: SyncOperation.SESSION_START,
      userId: this.userId,
      sessionId: this.sessionId,
      timestamp: new Date()
    });
    
    // Start heartbeat
    this.startHeartbeat();
    
    // Flush any buffered messages
    this.flushBuffer();
    
    resolve();
  }

  private onError(error: any, reject?: (error: any) => void): void {
    console.error('Sync connection error:', error);
    this.connectionStatus$.next(ConnectionStatus.ERROR);
    
    if (reject) {
      reject(error);
    }
    
    // Attempt reconnection
    this.attemptReconnection();
  }

  private attemptReconnection(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      this.connectionStatus$.next(ConnectionStatus.RECONNECTING);
      
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
      
      setTimeout(() => {
        if (this.userId) {
          this.connect(this.userId).catch(() => {
            this.attemptReconnection();
          });
        }
      }, delay);
    } else {
      this.connectionStatus$.next(ConnectionStatus.DISCONNECTED);
    }
  }

  private doSendMessage(message: SyncMessage): void {
    try {
      // Add to pending acknowledgments if required
      if (message.operation !== SyncOperation.HEARTBEAT) {
        this.pendingAcknowledgments.set(message.messageId, message);
      }
      
      // Send via STOMP
      this.stompClient!.send('/app/sync/message', {}, JSON.stringify(message));
      
    } catch (error) {
      console.error('Failed to send message:', error);
      this.bufferMessage(message);
    }
  }

  private bufferMessage(message: SyncMessage): void {
    // Check buffer size limit
    if (this.messageBuffer.length >= this.maxBufferSize) {
      // Remove oldest low-priority message
      for (let i = 0; i < this.messageBuffer.length; i++) {
        if (this.messageBuffer[i].message.priority === MessagePriority.LOW) {
          this.messageBuffer.splice(i, 1);
          break;
        }
      }
      
      // If still at limit, remove oldest message
      if (this.messageBuffer.length >= this.maxBufferSize) {
        this.messageBuffer.shift();
      }
    }
    
    this.messageBuffer.push({
      message: message,
      timestamp: new Date(),
      attempts: 0
    });
  }

  private handleIncomingMessage(message: SyncMessage): void {
    // Acknowledge receipt
    this.acknowledgeMessage(message.messageId);
    
    // Dispatch to appropriate subscribers
    const channelKey = `${message.recordType}_${message.recordId}`;
    const subject = this.messageSubscriptions.get(channelKey);
    if (subject) {
      subject.next(message);
    }
  }

  private handleGlobalMessage(message: SyncMessage): void {
    // Handle global sync events
    switch (message.operation) {
      case SyncOperation.FORCE_REFRESH:
        // Emit to all subscribers
        this.messageSubscriptions.forEach(subject => {
          subject.next(message);
        });
        break;
        
      default:
        console.log('Received global message:', message);
    }
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected()) {
        this.sendMessage({
          messageId: this.generateId(),
          recordId: '',
          recordType: 'heartbeat',
          operation: SyncOperation.HEARTBEAT,
          userId: this.userId,
          sessionId: this.sessionId,
          timestamp: new Date()
        });
      }
    }, this.heartbeatIntervalMs);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private startBufferProcessing(): void {
    // Process buffer every 5 seconds
    setInterval(() => {
      if (this.isConnected() && this.messageBuffer.length > 0) {
        const currentTime = new Date();
        const messagesToRetry = this.messageBuffer.filter(bufferedMsg => {
          return !bufferedMsg.nextRetry || bufferedMsg.nextRetry <= currentTime;
        });
        
        messagesToRetry.forEach(bufferedMsg => {
          // Remove from buffer
          const index = this.messageBuffer.indexOf(bufferedMsg);
          if (index > -1) {
            this.messageBuffer.splice(index, 1);
          }
          
          // Increment attempt count
          bufferedMsg.attempts++;
          
          try {
            this.doSendMessage(bufferedMsg.message);
          } catch (error) {
            // Re-buffer with exponential backoff
            if (bufferedMsg.attempts < 5) {
              bufferedMsg.nextRetry = new Date(currentTime.getTime() + (1000 * Math.pow(2, bufferedMsg.attempts)));
              this.messageBuffer.push(bufferedMsg);
            }
          }
        });
      }
    }, 5000);
  }

  private startAckTimeoutChecking(): void {
    // Check for ack timeouts every 10 seconds
    setInterval(() => {
      const currentTime = new Date().getTime();
      const timeoutMessages: string[] = [];
      
      this.pendingAcknowledgments.forEach((message, messageId) => {
        if (currentTime - message.timestamp.getTime() > this.ackTimeout) {
          timeoutMessages.push(messageId);
        }
      });
      
      // Retry timeout messages
      timeoutMessages.forEach(messageId => {
        const message = this.pendingAcknowledgments.get(messageId);
        if (message) {
          this.pendingAcknowledgments.delete(messageId);
          message.retryCount = (message.retryCount || 0) + 1;
          
          if (message.retryCount < 3) {
            this.sendMessage(message);
          }
        }
      });
    }, 10000);
  }

  private generateId(): string {
    return 'sync_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }
}