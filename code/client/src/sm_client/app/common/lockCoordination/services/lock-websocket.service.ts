import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, timer, EMPTY } from 'rxjs';
import { retryWhen, delay, take, tap, catchError, switchMap } from 'rxjs/operators';
import { LockEvent, LockRequest, LockResponse, ConnectionStatus, LockEventType } from '../models/lock-state.model';

declare const Stomp: any;

@Injectable({
  providedIn: 'root'
})
export class LockWebSocketService {
  private stompClient: any;
  private connectionStatus$ = new BehaviorSubject<ConnectionStatus>(ConnectionStatus.DISCONNECTED);
  private lockEvents$ = new Subject<LockEvent>();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;
  private reconnectDelay = 1000;
  private heartbeatInterval = 30000;
  private heartbeatTimer: any;

  private readonly WEBSOCKET_URL = '/ws/lock-coordination';
  private readonly LOCK_TOPIC = '/topic/lock-events';
  private readonly LOCK_QUEUE = '/queue/lock-responses';

  constructor() {
    this.initializeConnection();
  }

  private initializeConnection(): void {
    if (typeof Stomp !== 'undefined') {
      this.connect();
    } else {
      // Fallback to HTTP polling if WebSocket is not available
      console.warn('STOMP not available, using HTTP polling fallback');
      this.startHttpPolling();
    }
  }

  private connect(): void {
    try {
      const socket = new WebSocket(`ws://${window.location.host}${this.WEBSOCKET_URL}`);
      this.stompClient = Stomp.over(socket);
      
      this.stompClient.debug = (message: string) => {
        console.debug('[WebSocket]', message);
      };

      this.stompClient.connect(
        {},
        () => this.onConnected(),
        (error: any) => this.onError(error)
      );
    } catch (error) {
      console.error('WebSocket connection failed:', error);
      this.handleConnectionError();
    }
  }

  private onConnected(): void {
    console.log('WebSocket connected successfully');
    this.connectionStatus$.next(ConnectionStatus.CONNECTED);
    this.reconnectAttempts = 0;
    
    // Subscribe to lock events topic
    this.stompClient.subscribe(this.LOCK_TOPIC, (message: any) => {
      try {
        const lockEvent: LockEvent = JSON.parse(message.body);
        this.lockEvents$.next(lockEvent);
      } catch (error) {
        console.error('Error parsing lock event:', error);
      }
    });

    // Subscribe to personal lock response queue
    this.stompClient.subscribe(this.LOCK_QUEUE, (message: any) => {
      try {
        const lockResponse: LockResponse = JSON.parse(message.body);
        this.handleLockResponse(lockResponse);
      } catch (error) {
        console.error('Error parsing lock response:', error);
      }
    });

    this.startHeartbeat();
    this.emitConnectionEvent(LockEventType.CONNECTION_RESTORED);
  }

  private onError(error: any): void {
    console.error('WebSocket connection error:', error);
    this.connectionStatus$.next(ConnectionStatus.ERROR);
    this.handleConnectionError();
  }

  private handleConnectionError(): void {
    this.stopHeartbeat();
    this.emitConnectionEvent(LockEventType.CONNECTION_LOST);
    
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.connectionStatus$.next(ConnectionStatus.RECONNECTING);
      this.reconnectAttempts++;
      
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      console.log(`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, delay);
    } else {
      console.error('Max reconnection attempts reached');
      this.connectionStatus$.next(ConnectionStatus.DISCONNECTED);
      // Switch to HTTP polling fallback
      this.startHttpPolling();
    }
  }

  private startHeartbeat(): void {
    this.heartbeatTimer = setInterval(() => {
      if (this.stompClient && this.stompClient.connected) {
        this.stompClient.send('/app/heartbeat', {}, JSON.stringify({
          timestamp: Date.now(),
          sessionId: this.getSessionId()
        }));
      }
    }, this.heartbeatInterval);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private startHttpPolling(): void {
    // Fallback HTTP polling implementation
    console.log('Starting HTTP polling fallback');
    timer(0, 5000).pipe(
      switchMap(() => this.pollLockEvents()),
      catchError((error) => {
        console.error('HTTP polling error:', error);
        return EMPTY;
      })
    ).subscribe();
  }

  private pollLockEvents(): Observable<any> {
    // Implementation would make HTTP calls to poll for lock events
    // This is a placeholder for the HTTP fallback
    return EMPTY;
  }

  private handleLockResponse(response: LockResponse): void {
    // Handle lock operation responses
    console.log('Received lock response:', response);
  }

  private emitConnectionEvent(eventType: LockEventType): void {
    const event: LockEvent = {
      type: eventType,
      recordId: '',
      recordType: 'CONNECTION',
      timestamp: Date.now(),
      userId: this.getCurrentUserId(),
      sessionId: this.getSessionId()
    };
    this.lockEvents$.next(event);
  }

  public sendLockRequest(request: LockRequest): void {
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.send('/app/lock-request', {}, JSON.stringify(request));
    } else {
      console.warn('WebSocket not connected, queuing request');
      // Queue the request for when connection is restored
      this.queueLockRequest(request);
    }
  }

  private queueLockRequest(request: LockRequest): void {
    // Implementation to queue requests when disconnected
    console.log('Queuing lock request:', request);
  }

  public getLockEvents(): Observable<LockEvent> {
    return this.lockEvents$.asObservable();
  }

  public getConnectionStatus(): Observable<ConnectionStatus> {
    return this.connectionStatus$.asObservable();
  }

  public disconnect(): void {
    this.stopHeartbeat();
    if (this.stompClient && this.stompClient.connected) {
      this.stompClient.disconnect(() => {
        console.log('WebSocket disconnected');
        this.connectionStatus$.next(ConnectionStatus.DISCONNECTED);
      });
    }
  }

  private getCurrentUserId(): string {
    return window.localStorage.getItem('loginId') || 'anonymous';
  }

  private getSessionId(): string {
    let sessionId = sessionStorage.getItem('lock-session-id');
    if (!sessionId) {
      sessionId = this.generateSessionId();
      sessionStorage.setItem('lock-session-id', sessionId);
    }
    return sessionId;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}