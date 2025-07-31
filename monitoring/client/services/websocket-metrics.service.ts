import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';

/**
 * Client-side WebSocket metrics collection service for TIP application.
 * Tracks connection quality, message throughput, and user experience metrics.
 */
@Injectable({
  providedIn: 'root'
})
export class WebSocketMetricsService {
  
  private connectionMetrics = new BehaviorSubject<ConnectionMetrics>({
    isConnected: false,
    connectionDuration: 0,
    reconnectionCount: 0,
    lastConnectionTime: null,
    connectionQuality: 'unknown'
  });

  private messageMetrics = new BehaviorSubject<MessageMetrics>({
    messagesSent: 0,
    messagesReceived: 0,
    messagesFailure: 0,
    averageLatency: 0,
    lastMessageTime: null
  });

  private performanceMetrics = new BehaviorSubject<PerformanceMetrics>({
    averageLatency: 0,
    maxLatency: 0,
    minLatency: Number.MAX_VALUE,
    errorRate: 0,
    throughput: 0
  });

  private readonly sessionId: string;
  private connectionStartTime: number | null = null;
  private latencyMeasurements: number[] = [];
  private messageTimestamps: number[] = [];
  private errorCount = 0;
  private totalMessages = 0;

  constructor() {
    this.sessionId = this.generateSessionId();
    
    // Start periodic metrics calculation
    interval(10000).subscribe(() => {
      this.calculatePerformanceMetrics();
      this.updateConnectionDuration();
    });
  }

  /**
   * Records a WebSocket connection establishment
   */
  recordConnection(): void {
    this.connectionStartTime = Date.now();
    const currentMetrics = this.connectionMetrics.value;
    
    this.connectionMetrics.next({
      ...currentMetrics,
      isConnected: true,
      lastConnectionTime: new Date(),
      connectionQuality: 'good'
    });

    this.sendMetricsToServer('CONNECTION_ESTABLISHED', {
      sessionId: this.sessionId,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      connection: this.getConnectionInfo()
    });
  }

  /**
   * Records a WebSocket disconnection
   */
  recordDisconnection(reason: string = 'unknown'): void {
    const currentMetrics = this.connectionMetrics.value;
    const duration = this.connectionStartTime ? Date.now() - this.connectionStartTime : 0;
    
    this.connectionMetrics.next({
      ...currentMetrics,
      isConnected: false,
      connectionDuration: duration,
      connectionQuality: 'disconnected'
    });

    this.sendMetricsToServer('CONNECTION_LOST', {
      sessionId: this.sessionId,
      reason: reason,
      duration: duration,
      timestamp: Date.now()
    });

    this.connectionStartTime = null;
  }

  /**
   * Records a reconnection attempt
   */
  recordReconnection(): void {
    const currentMetrics = this.connectionMetrics.value;
    
    this.connectionMetrics.next({
      ...currentMetrics,
      reconnectionCount: currentMetrics.reconnectionCount + 1
    });

    this.sendMetricsToServer('RECONNECTION_ATTEMPT', {
      sessionId: this.sessionId,
      attemptNumber: currentMetrics.reconnectionCount + 1,
      timestamp: Date.now()
    });
  }

  /**
   * Records a message sent via WebSocket
   */
  recordMessageSent(messageType: string, messageSize: number, destination?: string): MessageTracker {
    const currentMetrics = this.messageMetrics.value;
    const sendTime = Date.now();
    
    this.messageMetrics.next({
      ...currentMetrics,
      messagesSent: currentMetrics.messagesSent + 1,
      lastMessageTime: new Date()
    });

    this.totalMessages++;
    this.messageTimestamps.push(sendTime);
    
    // Keep only recent timestamps for throughput calculation
    this.messageTimestamps = this.messageTimestamps.filter(
      timestamp => sendTime - timestamp < 60000 // Last minute
    );

    // Return a tracker for measuring round-trip time
    return new MessageTracker(sendTime, messageType, messageSize, destination);
  }

  /**
   * Records a message received via WebSocket
   */
  recordMessageReceived(messageType: string, messageSize: number, tracker?: MessageTracker): void {
    const currentMetrics = this.messageMetrics.value;
    const receiveTime = Date.now();
    
    this.messageMetrics.next({
      ...currentMetrics,
      messagesReceived: currentMetrics.messagesReceived + 1,
      lastMessageTime: new Date()
    });

    // Calculate latency if tracker is provided
    if (tracker) {
      const latency = receiveTime - tracker.sendTime;
      this.recordLatency(latency);
    }

    this.sendMetricsToServer('MESSAGE_RECEIVED', {
      sessionId: this.sessionId,
      messageType: messageType,
      messageSize: messageSize,
      timestamp: receiveTime
    });
  }

  /**
   * Records a message failure
   */
  recordMessageFailure(messageType: string, error: string, tracker?: MessageTracker): void {
    const currentMetrics = this.messageMetrics.value;
    
    this.messageMetrics.next({
      ...currentMetrics,
      messagesFailure: currentMetrics.messagesFailure + 1
    });

    this.errorCount++;

    this.sendMetricsToServer('MESSAGE_FAILURE', {
      sessionId: this.sessionId,
      messageType: messageType,
      error: error,
      timestamp: Date.now()
    });
  }

  /**
   * Records connection quality metrics
   */
  recordConnectionQuality(quality: ConnectionQuality): void {
    const currentMetrics = this.connectionMetrics.value;
    
    this.connectionMetrics.next({
      ...currentMetrics,
      connectionQuality: quality
    });
  }

  /**
   * Gets observable connection metrics
   */
  getConnectionMetrics(): Observable<ConnectionMetrics> {
    return this.connectionMetrics.asObservable();
  }

  /**
   * Gets observable message metrics
   */
  getMessageMetrics(): Observable<MessageMetrics> {
    return this.messageMetrics.asObservable();
  }

  /**
   * Gets observable performance metrics
   */
  getPerformanceMetrics(): Observable<PerformanceMetrics> {
    return this.performanceMetrics.asObservable();
  }

  /**
   * Gets current metrics summary
   */
  getMetricsSummary(): MetricsSummary {
    return {
      connection: this.connectionMetrics.value,
      messages: this.messageMetrics.value,
      performance: this.performanceMetrics.value,
      sessionId: this.sessionId,
      timestamp: new Date()
    };
  }

  /**
   * Records latency measurement
   */
  private recordLatency(latency: number): void {
    this.latencyMeasurements.push(latency);
    
    // Keep only recent measurements (last 100)
    if (this.latencyMeasurements.length > 100) {
      this.latencyMeasurements = this.latencyMeasurements.slice(-100);
    }
  }

  /**
   * Calculates performance metrics
   */
  private calculatePerformanceMetrics(): void {
    if (this.latencyMeasurements.length === 0) return;

    const avgLatency = this.latencyMeasurements.reduce((a, b) => a + b, 0) / this.latencyMeasurements.length;
    const maxLatency = Math.max(...this.latencyMeasurements);
    const minLatency = Math.min(...this.latencyMeasurements);
    const errorRate = this.totalMessages > 0 ? this.errorCount / this.totalMessages : 0;
    const throughput = this.messageTimestamps.length; // Messages per minute

    this.performanceMetrics.next({
      averageLatency: Math.round(avgLatency),
      maxLatency: maxLatency,
      minLatency: minLatency,
      errorRate: errorRate,
      throughput: throughput
    });
  }

  /**
   * Updates connection duration
   */
  private updateConnectionDuration(): void {
    if (!this.connectionStartTime) return;

    const currentMetrics = this.connectionMetrics.value;
    const duration = Date.now() - this.connectionStartTime;
    
    this.connectionMetrics.next({
      ...currentMetrics,
      connectionDuration: duration
    });
  }

  /**
   * Sends metrics to server for server-side monitoring
   */
  private sendMetricsToServer(eventType: string, data: any): void {
    // This would integrate with the existing WebSocket connection
    // to send metrics data to the server
    const metricsData = {
      eventType: eventType,
      sessionId: this.sessionId,
      timestamp: Date.now(),
      data: data
    };

    // In a real implementation, this would send via WebSocket
    console.log('Client Metrics:', metricsData);
  }

  /**
   * Generates a unique session ID
   */
  private generateSessionId(): string {
    return 'client_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Gets connection information
   */
  private getConnectionInfo(): any {
    return {
      protocol: location.protocol,
      host: location.host,
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      onLine: navigator.onLine
    };
  }
}

/**
 * Message tracker for measuring round-trip time
 */
export class MessageTracker {
  constructor(
    public readonly sendTime: number,
    public readonly messageType: string,
    public readonly messageSize: number,
    public readonly destination?: string
  ) {}
}

/**
 * Connection metrics interface
 */
export interface ConnectionMetrics {
  isConnected: boolean;
  connectionDuration: number;
  reconnectionCount: number;
  lastConnectionTime: Date | null;
  connectionQuality: ConnectionQuality;
}

/**
 * Message metrics interface
 */
export interface MessageMetrics {
  messagesSent: number;
  messagesReceived: number;
  messagesFailure: number;
  averageLatency: number;
  lastMessageTime: Date | null;
}

/**
 * Performance metrics interface
 */
export interface PerformanceMetrics {
  averageLatency: number;
  maxLatency: number;
  minLatency: number;
  errorRate: number;
  throughput: number;
}

/**
 * Complete metrics summary
 */
export interface MetricsSummary {
  connection: ConnectionMetrics;
  messages: MessageMetrics;
  performance: PerformanceMetrics;
  sessionId: string;
  timestamp: Date;
}

/**
 * Connection quality levels
 */
export type ConnectionQuality = 'excellent' | 'good' | 'fair' | 'poor' | 'disconnected' | 'unknown';