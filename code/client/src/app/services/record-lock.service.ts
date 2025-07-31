import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, interval, Subscription } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface LockRequest {
  recordType: string;
  recordId: string;
  lockType?: string; // 'READ', 'WRITE', 'EXCLUSIVE'
  sessionId?: string;
  recordVersion?: number;
  businessUnit?: string;
  lockTimeoutMinutes?: number;
}

export interface LockResponse {
  lockAcquired: boolean;
  lockId?: number;
  message: string;
  messageType: string;
  conflictReason?: string;
  currentLockHolder?: LockHolderInfo;
  remainingTimeMinutes?: number;
}

export interface LockHolderInfo {
  userId: string;
  userDisplayName?: string;
  lockType: string;
  acquiredTime: Date;
  remainingTimeMinutes: number;
  isCurrentUser: boolean;
  canForceUnlock: boolean;
}

export interface LockStatus {
  recordType: string;
  recordId: string;
  hasActiveLock: boolean;
  canAcquireLock: boolean;
  activeLocks: LockHolderInfo[];
  lockConflictReason?: string;
  requiresRefresh?: boolean;
}

export interface LockValidationResult {
  canSave: boolean;
  validationResult: string;
  conflictReason?: string;
  requiresRefresh?: boolean;
  refreshAction?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecordLockService {

  private readonly baseUrl = '/api/lock';
  private activeLocks = new Map<string, LockInfo>();
  private heartbeatSubscriptions = new Map<string, Subscription>();
  private lockStatusSubject = new BehaviorSubject<Map<string, LockStatus>>(new Map());

  constructor(private http: HttpClient) {
    // Initialize session ID
    this.sessionId = this.generateSessionId();
  }

  private sessionId: string;

  public getSessionId(): string {
    return this.sessionId;
  }

  /**
   * Acquire a lock on a record
   */
  public acquireLock(request: LockRequest): Observable<LockResponse> {
    const lockRequest = {
      ...request,
      sessionId: request.sessionId || this.sessionId
    };

    return this.http.post<LockResponse>(`${this.baseUrl}/acquire`, lockRequest)
      .pipe(
        map(response => {
          if (response.lockAcquired && response.lockId) {
            this.trackActiveLock(request.recordType, request.recordId, response.lockId);
            this.startHeartbeat(request.recordType, request.recordId);
          }
          return response;
        }),
        catchError(error => {
          console.error('Error acquiring lock:', error);
          return of({
            lockAcquired: false,
            message: 'Failed to acquire lock: ' + error.message,
            messageType: 'ERROR'
          });
        })
      );
  }

  /**
   * Release a lock on a record
   */
  public releaseLock(recordType: string, recordId: string): Observable<any> {
    const request = {
      recordType,
      recordId,
      sessionId: this.sessionId
    };

    return this.http.post(`${this.baseUrl}/release`, request)
      .pipe(
        map(response => {
          this.stopTrackingLock(recordType, recordId);
          this.stopHeartbeat(recordType, recordId);
          return response;
        }),
        catchError(error => {
          console.error('Error releasing lock:', error);
          return of({ message: 'Failed to release lock: ' + error.message, messageType: 'ERROR' });
        })
      );
  }

  /**
   * Get current lock status for a record
   */
  public getLockStatus(recordType: string, recordId: string): Observable<LockStatus> {
    return this.http.get<LockStatus>(`${this.baseUrl}/status`, {
      params: { recordType, recordId }
    }).pipe(
      catchError(error => {
        console.error('Error getting lock status:', error);
        return of({
          recordType,
          recordId,
          hasActiveLock: false,
          canAcquireLock: false,
          activeLocks: [],
          lockConflictReason: 'Error retrieving lock status'
        });
      })
    );
  }

  /**
   * Validate lock before saving
   */
  public validateLockBeforeSave(recordType: string, recordId: string, recordVersion?: number): Observable<LockValidationResult> {
    const request = {
      recordType,
      recordId,
      sessionId: this.sessionId,
      currentRecordVersion: recordVersion,
      saveAction: 'SAVE'
    };

    return this.http.post<LockValidationResult>(`${this.baseUrl}/validate`, request)
      .pipe(
        catchError(error => {
          console.error('Error validating lock:', error);
          return of({
            canSave: false,
            validationResult: 'ERROR',
            conflictReason: 'Error validating lock: ' + error.message,
            requiresRefresh: true
          });
        })
      );
  }

  /**
   * Upgrade a lock (e.g., from READ to WRITE)
   */
  public upgradeLock(recordType: string, recordId: string, newLockType: string): Observable<LockResponse> {
    const request = {
      recordType,
      recordId,
      sessionId: this.sessionId,
      newLockType
    };

    return this.http.post<LockResponse>(`${this.baseUrl}/upgrade`, request)
      .pipe(
        catchError(error => {
          console.error('Error upgrading lock:', error);
          return of({
            lockAcquired: false,
            message: 'Failed to upgrade lock: ' + error.message,
            messageType: 'ERROR'
          });
        })
      );
  }

  /**
   * Get all locks for current user
   */
  public getUserLocks(): Observable<any> {
    return this.http.get(`${this.baseUrl}/user-locks`, {
      params: { sessionId: this.sessionId }
    }).pipe(
      catchError(error => {
        console.error('Error getting user locks:', error);
        return of({ userLocks: [], totalLocks: 0 });
      })
    );
  }

  /**
   * Force release a lock (admin only)
   */
  public forceReleaseLock(lockId: number, reason: string): Observable<any> {
    const request = { reason };
    return this.http.delete(`${this.baseUrl}/force-release/${lockId}`, { body: request })
      .pipe(
        catchError(error => {
          console.error('Error force releasing lock:', error);
          return of({ message: 'Failed to force release lock: ' + error.message, messageType: 'ERROR' });
        })
      );
  }

  /**
   * Start automatic heartbeat for a locked record
   */
  private startHeartbeat(recordType: string, recordId: string): void {
    const key = `${recordType}:${recordId}`;
    
    // Stop existing heartbeat if any
    this.stopHeartbeat(recordType, recordId);
    
    // Start new heartbeat every 2 minutes
    const subscription = interval(120000).subscribe(() => {
      this.sendHeartbeat(recordType, recordId);
    });
    
    this.heartbeatSubscriptions.set(key, subscription);
  }

  /**
   * Stop heartbeat for a record
   */
  private stopHeartbeat(recordType: string, recordId: string): void {
    const key = `${recordType}:${recordId}`;
    const subscription = this.heartbeatSubscriptions.get(key);
    
    if (subscription) {
      subscription.unsubscribe();
      this.heartbeatSubscriptions.delete(key);
    }
  }

  /**
   * Send heartbeat to keep lock alive
   */
  private sendHeartbeat(recordType: string, recordId: string): void {
    const request = {
      recordType,
      recordId,
      sessionId: this.sessionId
    };

    this.http.post(`${this.baseUrl}/heartbeat`, request)
      .pipe(
        catchError(error => {
          console.warn('Heartbeat failed for', recordType, recordId, error);
          return of(null);
        })
      )
      .subscribe();
  }

  /**
   * Track an active lock
   */
  private trackActiveLock(recordType: string, recordId: string, lockId: number): void {
    const key = `${recordType}:${recordId}`;
    this.activeLocks.set(key, {
      recordType,
      recordId,
      lockId,
      acquiredTime: new Date()
    });
  }

  /**
   * Stop tracking a lock
   */
  private stopTrackingLock(recordType: string, recordId: string): void {
    const key = `${recordType}:${recordId}`;
    this.activeLocks.delete(key);
  }

  /**
   * Release all locks for current session (e.g., on page unload)
   */
  public releaseAllLocks(): Observable<any[]> {
    const releasePromises: Observable<any>[] = [];
    
    this.activeLocks.forEach((lockInfo, key) => {
      releasePromises.push(this.releaseLock(lockInfo.recordType, lockInfo.recordId));
    });
    
    return new Observable(observer => {
      if (releasePromises.length === 0) {
        observer.next([]);
        observer.complete();
        return;
      }
      
      // Execute all releases in parallel
      Promise.all(releasePromises.map(obs => obs.toPromise()))
        .then(results => {
          observer.next(results);
          observer.complete();
        })
        .catch(error => {
          observer.error(error);
        });
    });
  }

  /**
   * Check if user has an active lock on a record
   */
  public hasActiveLock(recordType: string, recordId: string): boolean {
    const key = `${recordType}:${recordId}`;
    return this.activeLocks.has(key);
  }

  /**
   * Generate a unique session ID
   */
  private generateSessionId(): string {
    return 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }

  /**
   * Get observable for lock status changes
   */
  public getLockStatusObservable(): Observable<Map<string, LockStatus>> {
    return this.lockStatusSubject.asObservable();
  }

  /**
   * Cleanup on service destroy
   */
  public cleanup(): void {
    // Stop all heartbeats
    this.heartbeatSubscriptions.forEach(subscription => subscription.unsubscribe());
    this.heartbeatSubscriptions.clear();
    
    // Release all locks
    this.releaseAllLocks().subscribe({
      next: () => console.log('All locks released during cleanup'),
      error: (error) => console.error('Error releasing locks during cleanup:', error)
    });
  }
}

interface LockInfo {
  recordType: string;
  recordId: string;
  lockId: number;
  acquiredTime: Date;
}