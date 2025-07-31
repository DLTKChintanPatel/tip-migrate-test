import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, combineLatest, timer } from 'rxjs';
import { map, filter, distinctUntilChanged, debounceTime, switchMap, take } from 'rxjs/operators';
import { 
  GlobalLockState, 
  LockState, 
  LockRequest, 
  LockResponse, 
  LockStatus, 
  LockRequestType, 
  ConnectionStatus, 
  SyncStatus, 
  LockEvent, 
  LockEventType, 
  LockOperation, 
  OperationStatus,
  ConflictData,
  ConflictStrategy,
  ConflictResolution
} from '../models/lock-state.model';
import { LockWebSocketService } from './lock-websocket.service';
import { LockPersistenceService } from './lock-persistence.service';

@Injectable({
  providedIn: 'root'
})
export class LockStateService {
  private readonly LOCK_TIMEOUT = 300000; // 5 minutes
  private readonly SYNC_INTERVAL = 30000; // 30 seconds
  private readonly MAX_RETRY_ATTEMPTS = 3;

  private globalState$ = new BehaviorSubject<GlobalLockState>(this.getInitialState());
  private lockEvents$ = new Subject<LockEvent>();
  private conflictResolutions$ = new Subject<ConflictResolution>();
  
  private syncTimer: any;
  private cleanupTimer: any;

  constructor(
    private webSocketService: LockWebSocketService,
    private persistenceService: LockPersistenceService
  ) {
    this.initializeService();
  }

  private getInitialState(): GlobalLockState {
    return {
      locks: {},
      connectionStatus: ConnectionStatus.DISCONNECTED,
      syncStatus: SyncStatus.OUT_OF_SYNC,
      lastSyncTimestamp: 0,
      pendingOperations: [],
      debugMode: false
    };
  }

  private initializeService(): void {
    // Load persisted state
    this.loadPersistedState();

    // Subscribe to WebSocket events
    this.webSocketService.getLockEvents().subscribe(event => {
      this.handleLockEvent(event);
    });

    // Subscribe to connection status changes
    this.webSocketService.getConnectionStatus().subscribe(status => {
      this.updateConnectionStatus(status);
    });

    // Start periodic sync
    this.startPeriodicSync();

    // Start cleanup timer for expired locks
    this.startCleanupTimer();

    // Handle browser tab synchronization
    this.initializeBrowserTabSync();
  }

  private async loadPersistedState(): Promise<void> {
    try {
      const persistedState = await this.persistenceService.loadState();
      if (persistedState) {
        this.globalState$.next({
          ...this.globalState$.value,
          locks: persistedState.locks,
          pendingOperations: persistedState.pendingOperations || []
        });
      }
    } catch (error) {
      console.error('Error loading persisted state:', error);
    }
  }

  private handleLockEvent(event: LockEvent): void {
    const currentState = this.globalState$.value;
    
    switch (event.type) {
      case LockEventType.LOCK_ACQUIRED:
      case LockEventType.LOCK_RELEASED:
      case LockEventType.LOCK_EXTENDED:
      case LockEventType.LOCK_EXPIRED:
        this.updateLockState(event);
        break;
        
      case LockEventType.LOCK_CONFLICT:
        this.handleLockConflict(event);
        break;
        
      case LockEventType.SYNC_REQUIRED:
        this.triggerSync();
        break;
        
      case LockEventType.CONNECTION_LOST:
        this.handleConnectionLost();
        break;
        
      case LockEventType.CONNECTION_RESTORED:
        this.handleConnectionRestored();
        break;
    }

    this.lockEvents$.next(event);
    this.persistState();
  }

  private updateLockState(event: LockEvent): void {
    if (!event.lockState) return;

    const currentState = this.globalState$.value;
    const recordKey = this.getRecordKey(event.recordId, event.recordType);
    
    const updatedLocks = {
      ...currentState.locks,
      [recordKey]: event.lockState
    };

    this.globalState$.next({
      ...currentState,
      locks: updatedLocks,
      lastSyncTimestamp: Date.now()
    });
  }

  private handleLockConflict(event: LockEvent): void {
    const recordKey = this.getRecordKey(event.recordId, event.recordType);
    const currentState = this.globalState$.value;
    
    // Mark lock as in conflict
    if (currentState.locks[recordKey]) {
      const conflictedLock: LockState = {
        ...currentState.locks[recordKey],
        lockStatus: LockStatus.CONFLICT,
        lastModified: Date.now()
      };

      const updatedLocks = {
        ...currentState.locks,
        [recordKey]: conflictedLock
      };

      this.globalState$.next({
        ...currentState,
        locks: updatedLocks
      });
    }
  }

  public async acquireLock(recordId: string, recordType: string): Promise<LockResponse> {
    const userId = this.getCurrentUserId();
    const sessionId = this.getSessionId();
    
    const request: LockRequest = {
      recordId,
      recordType,
      userId,
      sessionId,
      timestamp: Date.now(),
      requestType: LockRequestType.ACQUIRE
    };

    // Add optimistic update
    this.addOptimisticLock(recordId, recordType, userId, sessionId);

    // Send request via WebSocket
    this.webSocketService.sendLockRequest(request);

    // Add to pending operations
    this.addPendingOperation(request);

    return this.waitForLockResponse(recordId, recordType);
  }

  public async releaseLock(recordId: string, recordType: string): Promise<LockResponse> {
    const userId = this.getCurrentUserId();
    const sessionId = this.getSessionId();
    
    const request: LockRequest = {
      recordId,
      recordType,
      userId,
      sessionId,
      timestamp: Date.now(),
      requestType: LockRequestType.RELEASE
    };

    // Remove optimistic lock
    this.removeOptimisticLock(recordId, recordType);

    // Send request via WebSocket
    this.webSocketService.sendLockRequest(request);

    return this.waitForLockResponse(recordId, recordType);
  }

  public async extendLock(recordId: string, recordType: string): Promise<LockResponse> {
    const userId = this.getCurrentUserId();
    const sessionId = this.getSessionId();
    
    const request: LockRequest = {
      recordId,
      recordType,
      userId,
      sessionId,
      timestamp: Date.now(),
      requestType: LockRequestType.EXTEND
    };

    this.webSocketService.sendLockRequest(request);
    return this.waitForLockResponse(recordId, recordType);
  }

  private addOptimisticLock(recordId: string, recordType: string, userId: string, sessionId: string): void {
    const recordKey = this.getRecordKey(recordId, recordType);
    const currentState = this.globalState$.value;
    
    const optimisticLock: LockState = {
      recordId,
      recordType,
      lockHolder: userId,
      lockHolderSessionId: sessionId,
      lockTimestamp: Date.now(),
      lockStatus: LockStatus.PENDING,
      version: 1,
      lastModified: Date.now()
    };

    const updatedLocks = {
      ...currentState.locks,
      [recordKey]: optimisticLock
    };

    this.globalState$.next({
      ...currentState,
      locks: updatedLocks
    });
  }

  private removeOptimisticLock(recordId: string, recordType: string): void {
    const recordKey = this.getRecordKey(recordId, recordType);
    const currentState = this.globalState$.value;
    
    const updatedLocks = { ...currentState.locks };
    delete updatedLocks[recordKey];

    this.globalState$.next({
      ...currentState,
      locks: updatedLocks
    });
  }

  private async waitForLockResponse(recordId: string, recordType: string): Promise<LockResponse> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Lock operation timeout'));
      }, 10000);

      const subscription = this.lockEvents$.pipe(
        filter(event => event.recordId === recordId && event.recordType === recordType),
        take(1)
      ).subscribe(event => {
        clearTimeout(timeout);
        
        const recordKey = this.getRecordKey(recordId, recordType);
        const lockState = this.globalState$.value.locks[recordKey];
        
        resolve({
          success: event.type !== LockEventType.LOCK_CONFLICT,
          lockState: lockState,
          message: this.getLockResponseMessage(event.type)
        });
      });
    });
  }

  private addPendingOperation(request: LockRequest): void {
    const operation: LockOperation = {
      id: this.generateOperationId(),
      type: request.requestType,
      recordId: request.recordId,
      recordType: request.recordType,
      timestamp: request.timestamp,
      retryCount: 0,
      maxRetries: this.MAX_RETRY_ATTEMPTS,
      status: OperationStatus.PENDING
    };

    const currentState = this.globalState$.value;
    this.globalState$.next({
      ...currentState,
      pendingOperations: [...currentState.pendingOperations, operation]
    });
  }

  public getLockState(recordId: string, recordType: string): Observable<LockState | null> {
    const recordKey = this.getRecordKey(recordId, recordType);
    return this.globalState$.pipe(
      map(state => state.locks[recordKey] || null),
      distinctUntilChanged()
    );
  }

  public isRecordLocked(recordId: string, recordType: string): Observable<boolean> {
    return this.getLockState(recordId, recordType).pipe(
      map(lockState => lockState?.lockStatus === LockStatus.LOCKED)
    );
  }

  public isRecordLockedByCurrentUser(recordId: string, recordType: string): Observable<boolean> {
    const currentUserId = this.getCurrentUserId();
    const currentSessionId = this.getSessionId();
    
    return this.getLockState(recordId, recordType).pipe(
      map(lockState => 
        lockState?.lockStatus === LockStatus.LOCKED &&
        lockState.lockHolder === currentUserId &&
        lockState.lockHolderSessionId === currentSessionId
      )
    );
  }

  public getGlobalState(): Observable<GlobalLockState> {
    return this.globalState$.asObservable();
  }

  public getLockEvents(): Observable<LockEvent> {
    return this.lockEvents$.asObservable();
  }

  public resolveConflict(recordId: string, recordType: string, strategy: ConflictStrategy, resolvedData?: any): void {
    const resolution: ConflictResolution = {
      strategy,
      resolvedData,
      resolvedBy: this.getCurrentUserId(),
      resolvedAt: Date.now()
    };

    const recordKey = this.getRecordKey(recordId, recordType);
    const currentState = this.globalState$.value;
    
    if (currentState.locks[recordKey]) {
      const resolvedLock: LockState = {
        ...currentState.locks[recordKey],
        lockStatus: LockStatus.LOCKED,
        conflictResolution: resolution,
        lastModified: Date.now()
      };

      const updatedLocks = {
        ...currentState.locks,
        [recordKey]: resolvedLock
      };

      this.globalState$.next({
        ...currentState,
        locks: updatedLocks
      });
    }

    this.conflictResolutions$.next(resolution);
  }

  private startPeriodicSync(): void {
    this.syncTimer = setInterval(() => {
      this.triggerSync();
    }, this.SYNC_INTERVAL);
  }

  private startCleanupTimer(): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanupExpiredLocks();
    }, 60000); // Run every minute
  }

  private cleanupExpiredLocks(): void {
    const currentState = this.globalState$.value;
    const now = Date.now();
    const updatedLocks = { ...currentState.locks };
    let hasChanges = false;

    Object.keys(updatedLocks).forEach(key => {
      const lock = updatedLocks[key];
      if (now - lock.lockTimestamp > this.LOCK_TIMEOUT) {
        updatedLocks[key] = {
          ...lock,
          lockStatus: LockStatus.EXPIRED,
          lastModified: now
        };
        hasChanges = true;
      }
    });

    if (hasChanges) {
      this.globalState$.next({
        ...currentState,
        locks: updatedLocks
      });
      this.persistState();
    }
  }

  private triggerSync(): void {
    const currentState = this.globalState$.value;
    
    if (currentState.connectionStatus === ConnectionStatus.CONNECTED) {
      this.globalState$.next({
        ...currentState,
        syncStatus: SyncStatus.SYNCING
      });

      // Implementation would sync with server
      // For now, mark as synced
      setTimeout(() => {
        this.globalState$.next({
          ...this.globalState$.value,
          syncStatus: SyncStatus.SYNCED,
          lastSyncTimestamp: Date.now()
        });
      }, 1000);
    }
  }

  private updateConnectionStatus(status: ConnectionStatus): void {
    const currentState = this.globalState$.value;
    this.globalState$.next({
      ...currentState,
      connectionStatus: status
    });
  }

  private handleConnectionLost(): void {
    const currentState = this.globalState$.value;
    this.globalState$.next({
      ...currentState,
      syncStatus: SyncStatus.OUT_OF_SYNC
    });
  }

  private handleConnectionRestored(): void {
    // Retry pending operations
    this.retryPendingOperations();
    
    // Trigger immediate sync
    this.triggerSync();
  }

  private retryPendingOperations(): void {
    const currentState = this.globalState$.value;
    const pendingOps = currentState.pendingOperations.filter(
      op => op.status === OperationStatus.PENDING && op.retryCount < op.maxRetries
    );

    pendingOps.forEach(op => {
      const request: LockRequest = {
        recordId: op.recordId,
        recordType: op.recordType,
        userId: this.getCurrentUserId(),
        sessionId: this.getSessionId(),
        timestamp: Date.now(),
        requestType: op.type
      };

      this.webSocketService.sendLockRequest(request);
      
      // Update retry count
      op.retryCount++;
      op.status = OperationStatus.EXECUTING;
    });
  }

  private initializeBrowserTabSync(): void {
    // Listen for storage events for tab synchronization
    window.addEventListener('storage', (event) => {
      if (event.key === 'lock-state-sync') {
        const syncData = JSON.parse(event.newValue || '{}');
        this.handleTabSyncEvent(syncData);
      }
    });

    // Broadcast state changes to other tabs
    this.globalState$.pipe(
      debounceTime(500)
    ).subscribe(state => {
      this.broadcastToOtherTabs(state);
    });
  }

  private handleTabSyncEvent(syncData: any): void {
    if (syncData.locks) {
      const currentState = this.globalState$.value;
      this.globalState$.next({
        ...currentState,
        locks: { ...currentState.locks, ...syncData.locks },
        lastSyncTimestamp: Math.max(currentState.lastSyncTimestamp, syncData.timestamp || 0)
      });
    }
  }

  private broadcastToOtherTabs(state: GlobalLockState): void {
    const syncData = {
      locks: state.locks,
      timestamp: Date.now(),
      sessionId: this.getSessionId()
    };
    
    localStorage.setItem('lock-state-sync', JSON.stringify(syncData));
    // Remove immediately to trigger storage event
    setTimeout(() => {
      localStorage.removeItem('lock-state-sync');
    }, 100);
  }

  private async persistState(): Promise<void> {
    try {
      await this.persistenceService.saveState(this.globalState$.value);
    } catch (error) {
      console.error('Error persisting state:', error);
    }
  }

  private getRecordKey(recordId: string, recordType: string): string {
    return `${recordType}:${recordId}`;
  }

  private getCurrentUserId(): string {
    return window.localStorage.getItem('loginId') || 'anonymous';
  }

  private getSessionId(): string {
    let sessionId = sessionStorage.getItem('lock-session-id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('lock-session-id', sessionId);
    }
    return sessionId;
  }

  private generateOperationId(): string {
    return `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getLockResponseMessage(eventType: LockEventType): string {
    switch (eventType) {
      case LockEventType.LOCK_ACQUIRED:
        return 'Lock acquired successfully';
      case LockEventType.LOCK_RELEASED:
        return 'Lock released successfully';
      case LockEventType.LOCK_EXTENDED:
        return 'Lock extended successfully';
      case LockEventType.LOCK_CONFLICT:
        return 'Lock conflict detected';
      case LockEventType.LOCK_EXPIRED:
        return 'Lock has expired';
      default:
        return 'Lock operation completed';
    }
  }

  public enableDebugMode(): void {
    const currentState = this.globalState$.value;
    this.globalState$.next({
      ...currentState,
      debugMode: true
    });
  }

  public disableDebugMode(): void {
    const currentState = this.globalState$.value;
    this.globalState$.next({
      ...currentState,
      debugMode: false
    });
  }

  public destroy(): void {
    if (this.syncTimer) {
      clearInterval(this.syncTimer);
    }
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
    }
    this.webSocketService.disconnect();
  }
}