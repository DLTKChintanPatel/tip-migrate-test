import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { UserData } from '../common/user/user';
import { GLockFile } from '../common/dataservice/domain/gLockFile.model';
import $log from 'hlog';

export interface LockStatusUpdate {
  recordId: string;
  moduleCode: string;
  businessUnit: string;
  isLocked: boolean;
  lockedBy?: string;
  lockedByName?: string;
  lockDate?: Date;
  sessionId?: string;
}

export interface LockConflictInfo {
  recordId: string;
  moduleCode: string;
  conflictType: 'concurrent_edit' | 'stale_data' | 'lock_stolen';
  currentUser: string;
  conflictingUser: string;
  lastModified: Date;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecordLockWebSocketService implements OnDestroy {
  private websocket: WebSocket | null = null;
  private lockStatusSubject = new BehaviorSubject<Map<string, LockStatusUpdate>>(new Map());
  private lockConflictSubject = new Subject<LockConflictInfo>();
  private connectionStatusSubject = new BehaviorSubject<boolean>(false);
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 5000;
  private heartbeatInterval: any;
  private userData: UserData | null = null;

  public lockStatus$ = this.lockStatusSubject.asObservable();
  public lockConflicts$ = this.lockConflictSubject.asObservable();
  public connectionStatus$ = this.connectionStatusSubject.asObservable();

  constructor() {
    this.connect();
  }

  ngOnDestroy(): void {
    this.disconnect();
  }

  setUserData(userData: UserData): void {
    this.userData = userData;
  }

  private connect(): void {
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.host;
      const wsUrl = `${protocol}//${host}/ws/record-lock`;
      
      this.websocket = new WebSocket(wsUrl);
      
      this.websocket.onopen = () => {
        $log.info('WebSocket connected for record lock management');
        this.connectionStatusSubject.next(true);
        this.reconnectAttempts = 0;
        this.startHeartbeat();
        
        // Send authentication message
        if (this.userData) {
          this.sendMessage({
            type: 'authenticate',
            userId: this.userData.login,
            sessionId: this.userData.sessionId,
            businessUnit: this.userData.businessUnit
          });
        }
      };

      this.websocket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          this.handleMessage(message);
        } catch (error) {
          $log.error('Error parsing WebSocket message:', error);
        }
      };

      this.websocket.onclose = () => {
        $log.warn('WebSocket connection closed');
        this.connectionStatusSubject.next(false);
        this.stopHeartbeat();
        this.attemptReconnect();
      };

      this.websocket.onerror = (error) => {
        $log.error('WebSocket error:', error);
        this.connectionStatusSubject.next(false);
      };

    } catch (error) {
      $log.error('Failed to establish WebSocket connection:', error);
      this.attemptReconnect();
    }
  }

  private handleMessage(message: any): void {
    switch (message.type) {
      case 'lock_status_update':
        this.handleLockStatusUpdate(message.data);
        break;
      case 'lock_conflict':
        this.handleLockConflict(message.data);
        break;
      case 'heartbeat_ack':
        // Heartbeat acknowledged
        break;
      default:
        $log.warn('Unknown message type received:', message.type);
    }
  }

  private handleLockStatusUpdate(data: any): void {
    const lockUpdate: LockStatusUpdate = {
      recordId: data.recordId,
      moduleCode: data.moduleCode,
      businessUnit: data.businessUnit,
      isLocked: data.isLocked,
      lockedBy: data.lockedBy,
      lockedByName: data.lockedByName,
      lockDate: data.lockDate ? new Date(data.lockDate) : undefined,
      sessionId: data.sessionId
    };

    const currentLocks = new Map(this.lockStatusSubject.value);
    const lockKey = `${data.moduleCode}_${data.recordId}_${data.businessUnit}`;
    
    if (lockUpdate.isLocked) {
      currentLocks.set(lockKey, lockUpdate);
    } else {
      currentLocks.delete(lockKey);
    }
    
    this.lockStatusSubject.next(currentLocks);
  }

  private handleLockConflict(data: any): void {
    const conflict: LockConflictInfo = {
      recordId: data.recordId,
      moduleCode: data.moduleCode,
      conflictType: data.conflictType,
      currentUser: data.currentUser,
      conflictingUser: data.conflictingUser,
      lastModified: new Date(data.lastModified),
      message: data.message
    };

    this.lockConflictSubject.next(conflict);
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
        this.sendMessage({ type: 'heartbeat' });
      }
    }, 30000); // Send heartbeat every 30 seconds
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      $log.info(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval * this.reconnectAttempts);
    } else {
      $log.error('Max reconnection attempts reached. Please refresh the page.');
    }
  }

  private sendMessage(message: any): void {
    if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.send(JSON.stringify(message));
    }
  }

  private disconnect(): void {
    this.stopHeartbeat();
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }
  }

  // Public API methods
  
  acquireLock(recordId: string, moduleCode: string, businessUnit: string): void {
    this.sendMessage({
      type: 'acquire_lock',
      recordId,
      moduleCode,
      businessUnit,
      userId: this.userData?.login,
      sessionId: this.userData?.sessionId
    });
  }

  releaseLock(recordId: string, moduleCode: string, businessUnit: string): void {
    this.sendMessage({
      type: 'release_lock',
      recordId,
      moduleCode,
      businessUnit,
      userId: this.userData?.login,
      sessionId: this.userData?.sessionId
    });
  }

  refreshLock(recordId: string, moduleCode: string, businessUnit: string): void {
    this.sendMessage({
      type: 'refresh_lock',
      recordId,
      moduleCode,
      businessUnit,
      userId: this.userData?.login,
      sessionId: this.userData?.sessionId
    });
  }

  subscribeToRecord(recordId: string, moduleCode: string, businessUnit: string): void {
    this.sendMessage({
      type: 'subscribe',
      recordId,
      moduleCode,
      businessUnit,
      userId: this.userData?.login
    });
  }

  unsubscribeFromRecord(recordId: string, moduleCode: string, businessUnit: string): void {
    this.sendMessage({
      type: 'unsubscribe',
      recordId,
      moduleCode,
      businessUnit,
      userId: this.userData?.login
    });
  }

  getLockStatus(recordId: string, moduleCode: string, businessUnit: string): LockStatusUpdate | undefined {
    const lockKey = `${moduleCode}_${recordId}_${businessUnit}`;
    return this.lockStatusSubject.value.get(lockKey);
  }

  isRecordLocked(recordId: string, moduleCode: string, businessUnit: string): boolean {
    const lockStatus = this.getLockStatus(recordId, moduleCode, businessUnit);
    return lockStatus?.isLocked || false;
  }

  isRecordLockedByCurrentUser(recordId: string, moduleCode: string, businessUnit: string): boolean {
    const lockStatus = this.getLockStatus(recordId, moduleCode, businessUnit);
    return lockStatus?.isLocked && lockStatus.lockedBy === this.userData?.login || false;
  }

  getConnectionStatus(): boolean {
    return this.connectionStatusSubject.value;
  }
}