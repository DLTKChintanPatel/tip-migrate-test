import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject, interval } from 'rxjs';
import { takeUntil, filter, debounceTime } from 'rxjs/operators';
import { NotificationService } from '../common/notification/notification.service';
import { NonconformanceService } from '../components/nonconformance/nonconformance.service';
import { RecordLockInfo, createRecordLockSubscriptionTopic, generateRecordLockInfoMessage } from '../utils/recordLockUtils';
import { NonconformanceGetRequestDTO } from '../common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { RecordLockingRequestDTO } from '../common/dataservice/dto/recordLockingRequestDTO.model';
import { AngularDataService } from '../common/dataservice/angularDataService.service';

export interface LockState {
  isLocked: boolean;
  lockInfo?: RecordLockInfo;
  lockOwner?: string;
  lockTime?: Date;
  conflictDetected?: boolean;
  optimisticLockVersion?: number;
}

export interface RecordIdentifier {
  moduleName: string;
  recordId: number;
  businessUnit: string;
  recordType?: string;
}

export interface LockConflict {
  recordId: RecordIdentifier;
  conflictType: 'save_conflict' | 'lock_conflict' | 'stale_data';
  lockInfo: RecordLockInfo;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecordLockStateService implements OnDestroy {
  private destroy$ = new Subject<void>();
  private lockStates = new Map<string, BehaviorSubject<LockState>>();
  private lockConflicts$ = new BehaviorSubject<LockConflict[]>([]);
  private activeSubscriptions = new Map<string, any>();
  private heartbeatInterval = 30000; // 30 seconds
  private lockRefreshInterval = 60000; // 1 minute
  private tabId: string;
  private tabSyncChannel: BroadcastChannel;

  constructor(
    private notificationService: NotificationService,
    private nonconformanceService: NonconformanceService,
    private angularDataService: AngularDataService
  ) {
    this.tabId = this.generateTabId();
    this.initializeCrossTabSync();
    this.startHeartbeat();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.cleanupAllLocks();
    this.tabSyncChannel?.close();
  }

  /**
   * Initialize a lock state for a specific record
   */
  initializeLockState(recordId: RecordIdentifier): Observable<LockState> {
    const key = this.getRecordKey(recordId);
    
    if (!this.lockStates.has(key)) {
      const initialState: LockState = {
        isLocked: false,
        conflictDetected: false,
        optimisticLockVersion: 0
      };
      
      this.lockStates.set(key, new BehaviorSubject(initialState));
      this.setupWebSocketSubscription(recordId);
      this.checkInitialLockStatus(recordId);
    }
    
    return this.lockStates.get(key)!.asObservable();
  }

  /**
   * Acquire a lock on a record
   */
  async acquireLock(recordId: RecordIdentifier): Promise<boolean> {
    try {
      const request: NonconformanceGetRequestDTO = {
        businessUnit: recordId.businessUnit,
        ncnumber: recordId.recordId
      };

      const lockResult = await this.nonconformanceService.nonconformanceLock(request).toPromise();
      
      if (lockResult && lockResult.success) {
        this.updateLockState(recordId, {
          isLocked: true,
          lockOwner: this.getCurrentUser(),
          lockTime: new Date(),
          conflictDetected: false
        });
        
        this.startLockRefresh(recordId);
        this.broadcastLockChange(recordId, 'acquire');
        return true;
      } else {
        // Lock failed - record is locked by another user
        const lockInfo = lockResult?.recordLockInfo;
        if (lockInfo) {
          this.updateLockState(recordId, {
            isLocked: true,
            lockInfo: lockInfo,
            lockOwner: lockInfo.lockedBy,
            conflictDetected: true
          });
          
          this.addLockConflict({
            recordId,
            conflictType: 'lock_conflict',
            lockInfo,
            message: this.generateLockMessage(lockInfo)
          });
        }
        return false;
      }
    } catch (error) {
      console.error('Error acquiring lock:', error);
      return false;
    }
  }

  /**
   * Release a lock on a record
   */
  async releaseLock(recordId: RecordIdentifier, cleanup: boolean = true): Promise<boolean> {
    try {
      const request: NonconformanceGetRequestDTO = {
        businessUnit: recordId.businessUnit,
        ncnumber: recordId.recordId
      };

      const result = await this.nonconformanceService.unlockNc(request, cleanup).toPromise();
      
      if (result && result.success) {
        this.updateLockState(recordId, {
          isLocked: false,
          lockInfo: undefined,
          lockOwner: undefined,
          lockTime: undefined,
          conflictDetected: false
        });
        
        this.stopLockRefresh(recordId);
        this.broadcastLockChange(recordId, 'release');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error releasing lock:', error);
      return false;
    }
  }

  /**
   * Check if a record can be saved (optimistic locking check)
   */
  async canSaveRecord(recordId: RecordIdentifier, currentVersion?: number): Promise<boolean> {
    const currentState = this.getCurrentLockState(recordId);
    
    if (!currentState?.isLocked || currentState.lockOwner !== this.getCurrentUser()) {
      // Record is not locked by current user
      return false;
    }

    try {
      // Check for stale data by comparing versions
      const request: RecordLockingRequestDTO = {
        businessUnit: recordId.businessUnit,
        uniqueIdentifier: recordId.recordId,
        moduleName: recordId.moduleName
      };

      const statusResult = await this.nonconformanceService.recordLockStatus(request).toPromise();
      
      if (statusResult && statusResult.optimisticLockVersion && currentVersion) {
        if (statusResult.optimisticLockVersion !== currentVersion) {
          this.addLockConflict({
            recordId,
            conflictType: 'stale_data',
            lockInfo: statusResult.recordLockInfo || {},
            message: 'The record has been modified by another user. Please refresh and try again.'
          });
          return false;
        }
      }

      return true;
    } catch (error) {
      console.error('Error checking save capability:', error);
      return false;
    }
  }

  /**
   * Get current lock state for a record
   */
  getCurrentLockState(recordId: RecordIdentifier): LockState | null {
    const key = this.getRecordKey(recordId);
    return this.lockStates.get(key)?.value || null;
  }

  /**
   * Get lock conflicts observable
   */
  getLockConflicts(): Observable<LockConflict[]> {
    return this.lockConflicts$.asObservable();
  }

  /**
   * Clear a specific lock conflict
   */
  clearLockConflict(conflict: LockConflict): void {
    const currentConflicts = this.lockConflicts$.value;
    const updatedConflicts = currentConflicts.filter(c => 
      c.recordId !== conflict.recordId || c.conflictType !== conflict.conflictType
    );
    this.lockConflicts$.next(updatedConflicts);
  }

  /**
   * Clear all lock conflicts
   */
  clearAllLockConflicts(): void {
    this.lockConflicts$.next([]);
  }

  /**
   * Force refresh lock status from server
   */
  async refreshLockStatus(recordId: RecordIdentifier): Promise<void> {
    try {
      const request: RecordLockingRequestDTO = {
        businessUnit: recordId.businessUnit,
        uniqueIdentifier: recordId.recordId,
        moduleName: recordId.moduleName
      };

      const statusResult = await this.nonconformanceService.recordLockStatus(request).toPromise();
      
      if (statusResult) {
        const currentState = this.getCurrentLockState(recordId);
        this.updateLockState(recordId, {
          ...currentState,
          lockInfo: statusResult.recordLockInfo,
          optimisticLockVersion: statusResult.optimisticLockVersion,
          conflictDetected: statusResult.isLocked && statusResult.recordLockInfo?.lockedBy !== this.getCurrentUser()
        });
      }
    } catch (error) {
      console.error('Error refreshing lock status:', error);
    }
  }

  private getRecordKey(recordId: RecordIdentifier): string {
    return `${recordId.moduleName}_${recordId.recordId}_${recordId.businessUnit}`;
  }

  private updateLockState(recordId: RecordIdentifier, updates: Partial<LockState>): void {
    const key = this.getRecordKey(recordId);
    const currentState = this.lockStates.get(key);
    
    if (currentState) {
      const newState = { ...currentState.value, ...updates };
      currentState.next(newState);
    }
  }

  private setupWebSocketSubscription(recordId: RecordIdentifier): void {
    const topic = createRecordLockSubscriptionTopic(
      recordId.moduleName,
      recordId.recordId,
      recordId.businessUnit
    );
    
    if (!this.activeSubscriptions.has(topic)) {
      this.notificationService.subscribe(topic, {
        name: `RecordLockState_${topic}`,
        onNotificationArrived: (data: any) => {
          this.handleWebSocketLockUpdate(recordId, data);
        }
      });
      
      this.activeSubscriptions.set(topic, true);
    }
  }

  private handleWebSocketLockUpdate(recordId: RecordIdentifier, data: any): void {
    if (data.lockEvent) {
      const currentState = this.getCurrentLockState(recordId);
      
      switch (data.lockEvent.type) {
        case 'LOCK_ACQUIRED':
          if (data.lockEvent.lockedBy !== this.getCurrentUser()) {
            this.updateLockState(recordId, {
              isLocked: true,
              lockInfo: data.lockEvent.lockInfo,
              lockOwner: data.lockEvent.lockedBy,
              conflictDetected: true
            });
            
            this.addLockConflict({
              recordId,
              conflictType: 'lock_conflict',
              lockInfo: data.lockEvent.lockInfo,
              message: `Record has been locked by ${data.lockEvent.lockedByName || data.lockEvent.lockedBy}`
            });
          }
          break;
          
        case 'LOCK_RELEASED':
          if (currentState?.conflictDetected) {
            this.updateLockState(recordId, {
              isLocked: false,
              lockInfo: undefined,
              lockOwner: undefined,
              conflictDetected: false
            });
          }
          break;
          
        case 'RECORD_UPDATED':
          if (data.lockEvent.updatedBy !== this.getCurrentUser()) {
            this.updateLockState(recordId, {
              optimisticLockVersion: data.lockEvent.newVersion
            });
            
            if (currentState?.isLocked && currentState.lockOwner === this.getCurrentUser()) {
              this.addLockConflict({
                recordId,
                conflictType: 'save_conflict',
                lockInfo: data.lockEvent.lockInfo || {},
                message: 'Record has been updated by another user while you were editing.'
              });
            }
          }
          break;
      }
    }
  }

  private async checkInitialLockStatus(recordId: RecordIdentifier): Promise<void> {
    try {
      const request: RecordLockingRequestDTO = {
        businessUnit: recordId.businessUnit,
        uniqueIdentifier: recordId.recordId,
        moduleName: recordId.moduleName
      };

      const statusResult = await this.nonconformanceService.recordLockStatus(request).toPromise();
      
      if (statusResult && statusResult.isLocked) {
        this.updateLockState(recordId, {
          isLocked: true,
          lockInfo: statusResult.recordLockInfo,
          lockOwner: statusResult.recordLockInfo?.lockedBy,
          optimisticLockVersion: statusResult.optimisticLockVersion,
          conflictDetected: statusResult.recordLockInfo?.lockedBy !== this.getCurrentUser()
        });
      }
    } catch (error) {
      console.error('Error checking initial lock status:', error);
    }
  }

  private startLockRefresh(recordId: RecordIdentifier): void {
    const key = this.getRecordKey(recordId);
    
    interval(this.lockRefreshInterval)
      .pipe(
        takeUntil(this.destroy$),
        filter(() => {
          const state = this.getCurrentLockState(recordId);
          return state?.isLocked === true && state?.lockOwner === this.getCurrentUser();
        })
      )
      .subscribe(() => {
        this.refreshLockHeartbeat(recordId);
      });
  }

  private stopLockRefresh(recordId: RecordIdentifier): void {
    // Lock refresh is automatically stopped when the record is unlocked
    // due to the filter in startLockRefresh
  }

  private async refreshLockHeartbeat(recordId: RecordIdentifier): Promise<void> {
    try {
      const request: RecordLockingRequestDTO = {
        businessUnit: recordId.businessUnit,
        uniqueIdentifier: recordId.recordId,
        moduleName: recordId.moduleName
      };

      await this.nonconformanceService.updateRecordLockWithNewSession(request).toPromise();
    } catch (error) {
      console.error('Error refreshing lock heartbeat:', error);
    }
  }

  private startHeartbeat(): void {
    interval(this.heartbeatInterval)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.lockStates.forEach((state, key) => {
          if (state.value.isLocked && state.value.lockOwner === this.getCurrentUser()) {
            const recordId = this.parseRecordKey(key);
            if (recordId) {
              this.refreshLockHeartbeat(recordId);
            }
          }
        });
      });
  }

  private parseRecordKey(key: string): RecordIdentifier | null {
    const parts = key.split('_');
    if (parts.length >= 3) {
      return {
        moduleName: parts[0],
        recordId: parseInt(parts[1]),
        businessUnit: parts[2]
      };
    }
    return null;
  }

  private initializeCrossTabSync(): void {
    this.tabSyncChannel = new BroadcastChannel('tip_lock_sync');
    
    this.tabSyncChannel.addEventListener('message', (event) => {
      if (event.data.source !== this.tabId) {
        this.handleCrossTabMessage(event.data);
      }
    });
  }

  private handleCrossTabMessage(data: any): void {
    if (data.type === 'lock_change') {
      const recordId = data.recordId;
      const key = this.getRecordKey(recordId);
      
      if (this.lockStates.has(key)) {
        this.refreshLockStatus(recordId);
      }
    }
  }

  private broadcastLockChange(recordId: RecordIdentifier, action: 'acquire' | 'release'): void {
    this.tabSyncChannel.postMessage({
      type: 'lock_change',
      source: this.tabId,
      recordId,
      action,
      timestamp: new Date().toISOString()
    });
  }

  private generateTabId(): string {
    return `tab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private addLockConflict(conflict: LockConflict): void {
    const currentConflicts = this.lockConflicts$.value;
    const existingIndex = currentConflicts.findIndex(c => 
      c.recordId === conflict.recordId && c.conflictType === conflict.conflictType
    );
    
    if (existingIndex >= 0) {
      currentConflicts[existingIndex] = conflict;
    } else {
      currentConflicts.push(conflict);
    }
    
    this.lockConflicts$.next([...currentConflicts]);
  }

  private generateLockMessage(lockInfo: RecordLockInfo): string {
    // Using existing utility for consistent messaging
    const vari = [{ RECORD_LOCK_INFO_MESSAGE: 'Record is locked by %1% (%2%) since %3%' }];
    return generateRecordLockInfoMessage(vari, lockInfo);
  }

  private getCurrentUser(): string {
    return this.angularDataService.getUser().getUserData().loginId || 'unknown';
  }

  private cleanupAllLocks(): void {
    this.lockStates.forEach((state, key) => {
      if (state.value.isLocked && state.value.lockOwner === this.getCurrentUser()) {
        const recordId = this.parseRecordKey(key);
        if (recordId) {
          this.releaseLock(recordId, true);
        }
      }
    });

    this.activeSubscriptions.forEach((_, topic) => {
      this.notificationService.unsubscribe(topic, { name: `RecordLockState_${topic}` });
    });

    this.lockStates.clear();
    this.activeSubscriptions.clear();
  }
}