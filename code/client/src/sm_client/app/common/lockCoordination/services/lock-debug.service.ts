import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { LockStateService } from './lock-state.service';
import { LockWebSocketService } from './lock-websocket.service';
import { GlobalLockState, LockEvent, LockState, ConnectionStatus, SyncStatus } from '../models/lock-state.model';

export interface DebugInfo {
  timestamp: number;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  category: string;
  message: string;
  data?: any;
}

export interface StateSnapshot {
  timestamp: number;
  globalState: GlobalLockState;
  activeLocks: number;
  pendingOperations: number;
  connectionStatus: ConnectionStatus;
  memoryUsage?: number;
}

export interface PerformanceMetrics {
  lockAcquisitionTime: number[];
  lockReleaseTime: number[];
  syncLatency: number[];
  conflictResolutionTime: number[];
  averageResponseTime: number;
  errorRate: number;
  operationsPerMinute: number;
}

@Injectable({
  providedIn: 'root'
})
export class LockDebugService {
  private debugLogs$ = new BehaviorSubject<DebugInfo[]>([]);
  private stateSnapshots$ = new BehaviorSubject<StateSnapshot[]>([]);
  private performanceMetrics$ = new BehaviorSubject<PerformanceMetrics>(this.getInitialMetrics());
  
  private readonly MAX_LOGS = 1000;
  private readonly MAX_SNAPSHOTS = 100;
  private readonly SNAPSHOT_INTERVAL = 10000; // 10 seconds
  
  private isDebugging = false;
  private operationStartTimes = new Map<string, number>();
  private snapshotTimer: any;

  constructor(
    private lockStateService: LockStateService,
    private webSocketService: LockWebSocketService
  ) {
    this.initializeDebugger();
  }

  private initializeDebugger(): void {
    // Subscribe to lock events for debugging
    this.lockStateService.getLockEvents().subscribe(event => {
      this.logEvent('LOCK_EVENT', `${event.type} for ${event.recordType}:${event.recordId}`, event);
      this.updatePerformanceMetrics(event);
    });

    // Subscribe to state changes
    this.lockStateService.getGlobalState().subscribe(state => {
      if (this.isDebugging) {
        this.logDebugInfo('STATE_CHANGE', 'Global state updated', {
          locksCount: Object.keys(state.locks).length,
          pendingOps: state.pendingOperations.length,
          connectionStatus: state.connectionStatus,
          syncStatus: state.syncStatus
        });
      }
    });

    // Subscribe to connection status
    this.webSocketService.getConnectionStatus().subscribe(status => {
      this.logEvent('CONNECTION', `Connection status changed to ${status}`);
    });
  }

  public enableDebugging(): void {
    if (this.isDebugging) return;
    
    this.isDebugging = true;
    this.lockStateService.enableDebugMode();
    this.startStateSnapshots();
    this.logInfo('DEBUG', 'Lock coordination debugging enabled');
  }

  public disableDebugging(): void {
    if (!this.isDebugging) return;
    
    this.isDebugging = false;
    this.lockStateService.disableDebugMode();
    this.stopStateSnapshots();
    this.logInfo('DEBUG', 'Lock coordination debugging disabled');
  }

  public isDebugMode(): boolean {
    return this.isDebugging;
  }

  public getDebugLogs(): Observable<DebugInfo[]> {
    return this.debugLogs$.asObservable();
  }

  public getStateSnapshots(): Observable<StateSnapshot[]> {
    return this.stateSnapshots$.asObservable();
  }

  public getPerformanceMetrics(): Observable<PerformanceMetrics> {
    return this.performanceMetrics$.asObservable();
  }

  public logInfo(category: string, message: string, data?: any): void {
    this.addDebugLog('INFO', category, message, data);
  }

  public logWarning(category: string, message: string, data?: any): void {
    this.addDebugLog('WARN', category, message, data);
  }

  public logError(category: string, message: string, data?: any): void {
    this.addDebugLog('ERROR', category, message, data);
  }

  public logDebugInfo(category: string, message: string, data?: any): void {
    if (this.isDebugging) {
      this.addDebugLog('DEBUG', category, message, data);
    }
  }

  private logEvent(category: string, message: string, data?: any): void {
    this.addDebugLog('INFO', category, message, data);
  }

  private addDebugLog(level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG', category: string, message: string, data?: any): void {
    const log: DebugInfo = {
      timestamp: Date.now(),
      level,
      category,
      message,
      data
    };

    const currentLogs = this.debugLogs$.value;
    const updatedLogs = [log, ...currentLogs].slice(0, this.MAX_LOGS);
    this.debugLogs$.next(updatedLogs);

    // Also log to console in debug mode
    if (this.isDebugging) {
      const consoleMessage = `[${category}] ${message}`;
      switch (level) {
        case 'ERROR':
          console.error(consoleMessage, data);
          break;
        case 'WARN':
          console.warn(consoleMessage, data);
          break;
        case 'DEBUG':
          console.debug(consoleMessage, data);
          break;
        default:
          console.log(consoleMessage, data);
      }
    }
  }

  private startStateSnapshots(): void {
    this.snapshotTimer = setInterval(() => {
      this.takeStateSnapshot();
    }, this.SNAPSHOT_INTERVAL);
  }

  private stopStateSnapshots(): void {
    if (this.snapshotTimer) {
      clearInterval(this.snapshotTimer);
      this.snapshotTimer = null;
    }
  }

  private takeStateSnapshot(): void {
    this.lockStateService.getGlobalState().pipe(
      map(state => ({
        timestamp: Date.now(),
        globalState: state,
        activeLocks: Object.keys(state.locks).filter(key => 
          state.locks[key].lockStatus === 'LOCKED'
        ).length,
        pendingOperations: state.pendingOperations.length,
        connectionStatus: state.connectionStatus,
        memoryUsage: this.getMemoryUsage()
      }))
    ).subscribe(snapshot => {
      const currentSnapshots = this.stateSnapshots$.value;
      const updatedSnapshots = [snapshot, ...currentSnapshots].slice(0, this.MAX_SNAPSHOTS);
      this.stateSnapshots$.next(updatedSnapshots);
    });
  }

  private getMemoryUsage(): number | undefined {
    if ('memory' in performance) {
      return (performance as any).memory.usedJSHeapSize;
    }
    return undefined;
  }

  public startOperation(operationId: string, operationType: string): void {
    this.operationStartTimes.set(operationId, Date.now());
    this.logDebugInfo('OPERATION', `Started ${operationType} operation`, { operationId });
  }

  public endOperation(operationId: string, operationType: string, success: boolean): void {
    const startTime = this.operationStartTimes.get(operationId);
    if (startTime) {
      const duration = Date.now() - startTime;
      this.operationStartTimes.delete(operationId);
      
      this.logDebugInfo('OPERATION', `${success ? 'Completed' : 'Failed'} ${operationType} operation in ${duration}ms`, { 
        operationId, 
        duration,
        success 
      });

      this.updateOperationMetrics(operationType, duration, success);
    }
  }

  private updateOperationMetrics(operationType: string, duration: number, success: boolean): void {
    const currentMetrics = this.performanceMetrics$.value;
    
    switch (operationType) {
      case 'ACQUIRE':
        currentMetrics.lockAcquisitionTime.push(duration);
        break;
      case 'RELEASE':
        currentMetrics.lockReleaseTime.push(duration);
        break;
      case 'SYNC':
        currentMetrics.syncLatency.push(duration);
        break;
      case 'CONFLICT_RESOLUTION':
        currentMetrics.conflictResolutionTime.push(duration);
        break;
    }

    // Update derived metrics
    currentMetrics.averageResponseTime = this.calculateAverageResponseTime(currentMetrics);
    currentMetrics.errorRate = this.calculateErrorRate(success);
    currentMetrics.operationsPerMinute = this.calculateOperationsPerMinute();

    this.performanceMetrics$.next(currentMetrics);
  }

  private updatePerformanceMetrics(event: LockEvent): void {
    // Update metrics based on lock events
    const currentMetrics = this.performanceMetrics$.value;
    currentMetrics.operationsPerMinute = this.calculateOperationsPerMinute();
    this.performanceMetrics$.next(currentMetrics);
  }

  private calculateAverageResponseTime(metrics: PerformanceMetrics): number {
    const allTimes = [
      ...metrics.lockAcquisitionTime,
      ...metrics.lockReleaseTime,
      ...metrics.syncLatency,
      ...metrics.conflictResolutionTime
    ];
    
    if (allTimes.length === 0) return 0;
    return allTimes.reduce((sum, time) => sum + time, 0) / allTimes.length;
  }

  private calculateErrorRate(lastOperationSuccess: boolean): number {
    // Simplified error rate calculation
    // In a real implementation, this would track errors over time
    return lastOperationSuccess ? 0 : 0.1;
  }

  private calculateOperationsPerMinute(): number {
    const logs = this.debugLogs$.value;
    const oneMinuteAgo = Date.now() - 60000;
    const recentOperations = logs.filter(log => 
      log.timestamp > oneMinuteAgo && log.category === 'LOCK_EVENT'
    );
    return recentOperations.length;
  }

  private getInitialMetrics(): PerformanceMetrics {
    return {
      lockAcquisitionTime: [],
      lockReleaseTime: [],
      syncLatency: [],
      conflictResolutionTime: [],
      averageResponseTime: 0,
      errorRate: 0,
      operationsPerMinute: 0
    };
  }

  public exportDebugData(): string {
    const data = {
      timestamp: Date.now(),
      isDebugging: this.isDebugging,
      logs: this.debugLogs$.value,
      snapshots: this.stateSnapshots$.value,
      metrics: this.performanceMetrics$.value
    };
    
    return JSON.stringify(data, null, 2);
  }

  public importDebugData(dataJson: string): void {
    try {
      const data = JSON.parse(dataJson);
      
      if (data.logs) {
        this.debugLogs$.next(data.logs);
      }
      
      if (data.snapshots) {
        this.stateSnapshots$.next(data.snapshots);
      }
      
      if (data.metrics) {
        this.performanceMetrics$.next(data.metrics);
      }
      
      this.logInfo('DEBUG', 'Debug data imported successfully');
    } catch (error) {
      this.logError('DEBUG', 'Failed to import debug data', error);
    }
  }

  public clearDebugData(): void {
    this.debugLogs$.next([]);
    this.stateSnapshots$.next([]);
    this.performanceMetrics$.next(this.getInitialMetrics());
    this.logInfo('DEBUG', 'Debug data cleared');
  }

  public getSystemInfo(): any {
    return {
      userAgent: navigator.userAgent,
      timestamp: Date.now(),
      lockServiceVersion: '1.0.0',
      supportedFeatures: {
        webSocket: typeof WebSocket !== 'undefined',
        indexedDB: typeof indexedDB !== 'undefined',
        localStorage: typeof localStorage !== 'undefined',
        sessionStorage: typeof sessionStorage !== 'undefined',
        broadcastChannel: typeof BroadcastChannel !== 'undefined'
      },
      currentState: {
        isDebugging: this.isDebugging,
        logCount: this.debugLogs$.value.length,
        snapshotCount: this.stateSnapshots$.value.length
      }
    };
  }

  public validateState(): { isValid: boolean; issues: string[] } {
    const issues: string[] = [];
    
    // Get current state for validation
    let currentState: GlobalLockState | null = null;
    this.lockStateService.getGlobalState().pipe(
      filter(state => !!state)
    ).subscribe(state => {
      currentState = state;
    });

    if (!currentState) {
      issues.push('Unable to retrieve current state');
      return { isValid: false, issues };
    }

    // Validate locks
    Object.entries(currentState.locks).forEach(([key, lock]) => {
      if (!this.isValidLockState(lock)) {
        issues.push(`Invalid lock state for ${key}`);
      }
      
      if (this.isLockExpired(lock)) {
        issues.push(`Expired lock detected for ${key}`);
      }
    });

    // Validate pending operations
    currentState.pendingOperations.forEach((op, index) => {
      if (!this.isValidOperation(op)) {
        issues.push(`Invalid pending operation at index ${index}`);
      }
    });

    // Validate connection status consistency
    if (currentState.connectionStatus === ConnectionStatus.CONNECTED && 
        currentState.syncStatus === SyncStatus.OUT_OF_SYNC) {
      issues.push('Connection is up but sync status indicates out of sync');
    }

    const isValid = issues.length === 0;
    this.logInfo('VALIDATION', `State validation ${isValid ? 'passed' : 'failed'}`, { issues });
    
    return { isValid, issues };
  }

  private isValidLockState(lock: LockState): boolean {
    return !!(lock.recordId && lock.recordType && lock.lockHolder && 
              lock.lockTimestamp && lock.lastModified);
  }

  private isLockExpired(lock: LockState): boolean {
    const LOCK_TIMEOUT = 300000; // 5 minutes
    return Date.now() - lock.lockTimestamp > LOCK_TIMEOUT;
  }

  private isValidOperation(operation: any): boolean {
    return !!(operation.id && operation.recordId && operation.recordType && 
              operation.type && operation.timestamp !== undefined);
  }

  public destroy(): void {
    this.stopStateSnapshots();
    this.operationStartTimes.clear();
  }
}