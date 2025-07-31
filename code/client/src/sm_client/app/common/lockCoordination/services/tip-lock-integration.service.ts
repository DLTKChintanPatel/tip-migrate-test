import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, filter, switchMap } from 'rxjs/operators';
import { LockStateService } from './lock-state.service';
import { LockDebugService } from './lock-debug.service';
import { StateInfoService } from '../../stateInfoService/stateInfoService.service';
import { AngularDataService } from '../../dataservice/angularDataService.service';
import { LockStatus, LockEvent, LockEventType } from '../models/lock-state.model';

export interface TipRecordContext {
  recordType: string;
  recordId: string;
  module: string;
  currentState: string;
  userId: string;
  businessUnit: string;
}

@Injectable({
  providedIn: 'root'
})
export class TipLockIntegrationService {
  private currentContext$ = new BehaviorSubject<TipRecordContext | null>(null);
  private initialized = false;

  constructor(
    private lockStateService: LockStateService,
    private lockDebugService: LockDebugService,
    private stateInfoService: StateInfoService,
    private angularDataService: AngularDataService
  ) {
    this.initialize();
  }

  private initialize(): void {
    if (this.initialized) return;
    this.initialized = true;

    this.lockDebugService.logInfo('INTEGRATION', 'TIP Lock Integration Service initialized');

    // Subscribe to state transitions to auto-manage locks
    this.stateInfoService.getTransitionInfo() && this.setupStateTransitionHandling();

    // Subscribe to lock events for TIP-specific handling
    this.lockStateService.getLockEvents().subscribe(event => {
      this.handleLockEvent(event);
    });

    // Set up business unit change handling
    this.setupBusinessUnitHandling();
  }

  private setupStateTransitionHandling(): void {
    // Use a custom observer since StateInfoService doesn't expose Observable
    const checkStateTransitions = () => {
      const transitionInfo = this.stateInfoService.getTransitionInfo();
      if (transitionInfo) {
        this.handleStateTransition(transitionInfo);
      }
    };

    // Check for state transitions periodically
    setInterval(checkStateTransitions, 1000);
  }

  private handleStateTransition(transitionInfo: any): void {
    const context = this.extractRecordContext(transitionInfo);
    
    if (context) {
      this.updateCurrentContext(context);
      this.handleContextChange(context);
    }
  }

  private extractRecordContext(transitionInfo: any): TipRecordContext | null {
    const currentState = transitionInfo.currentState;
    const stateParams = transitionInfo.currentStateParams;
    
    if (!currentState || !stateParams) {
      return null;
    }

    // Extract record information based on TIP state patterns
    let recordType = '';
    let recordId = '';
    let module = '';

    // Map TIP states to record types
    if (currentState.includes('nonconform')) {
      recordType = 'NC';
      module = 'NonConformance';
      recordId = stateParams.ncNumber || stateParams.id;
    } else if (currentState.includes('corrective')) {
      recordType = 'CA';
      module = 'CorrectiveAction';
      recordId = stateParams.caNumber || stateParams.id;
    } else if (currentState.includes('change')) {
      recordType = 'CH';
      module = 'ChangeControl';
      recordId = stateParams.chNumber || stateParams.id;
    } else if (currentState.includes('inspection')) {
      recordType = 'IP';
      module = 'InProcessInspection';
      recordId = stateParams.ipNumber || stateParams.id;
    } else if (currentState.includes('receiving')) {
      recordType = 'RI';
      module = 'ReceivingInspection';
      recordId = stateParams.riNumber || stateParams.id;
    } else if (currentState.includes('gage') || currentState.includes('tool')) {
      recordType = 'GT';
      module = 'GageAndTool';
      recordId = stateParams.gtNumber || stateParams.id;
    } else if (currentState.includes('document')) {
      recordType = 'DM';
      module = 'DocumentManagement';
      recordId = stateParams.dmNumber || stateParams.id;
    }

    if (!recordType || !recordId) {
      return null;
    }

    return {
      recordType,
      recordId,
      module,
      currentState,
      userId: this.getCurrentUserId(),
      businessUnit: this.getCurrentBusinessUnit()
    };
  }

  private updateCurrentContext(context: TipRecordContext): void {
    const previousContext = this.currentContext$.value;
    
    // Release lock from previous context if different record
    if (previousContext && 
        (previousContext.recordId !== context.recordId || 
         previousContext.recordType !== context.recordType)) {
      this.releaseLockForContext(previousContext);
    }

    this.currentContext$.next(context);
    this.lockDebugService.logDebugInfo('CONTEXT', 'Context updated', context);
  }

  private async handleContextChange(context: TipRecordContext): Promise<void> {
    // Acquire lock for the new context if it's an editable state
    if (this.isEditableState(context.currentState)) {
      try {
        const response = await this.lockStateService.acquireLock(context.recordId, context.recordType);
        
        if (!response.success) {
          this.handleLockAcquisitionFailure(context, response);
        }
      } catch (error) {
        this.lockDebugService.logError('INTEGRATION', 'Failed to acquire lock for context', { context, error });
      }
    }
  }

  private isEditableState(stateName: string): boolean {
    // Define which states are editable (not read-only or list states)
    const editablePatterns = [
      'identification',
      'discrepancy',
      'disposition',
      'analysis',
      'action',
      'verification',
      'edit',
      'create',
      'modify'
    ];

    const readOnlyPatterns = [
      'list',
      'view',
      'readonly',
      'report',
      'print',
      'search'
    ];

    const lowerState = stateName.toLowerCase();
    
    // Check if it's explicitly read-only
    if (readOnlyPatterns.some(pattern => lowerState.includes(pattern))) {
      return false;
    }

    // Check if it's explicitly editable
    return editablePatterns.some(pattern => lowerState.includes(pattern));
  }

  private async releaseLockForContext(context: TipRecordContext): Promise<void> {
    try {
      await this.lockStateService.releaseLock(context.recordId, context.recordType);
      this.lockDebugService.logDebugInfo('INTEGRATION', 'Released lock for context', context);
    } catch (error) {
      this.lockDebugService.logError('INTEGRATION', 'Failed to release lock for context', { context, error });
    }
  }

  private handleLockAcquisitionFailure(context: TipRecordContext, response: any): void {
    this.lockDebugService.logWarning('INTEGRATION', 'Lock acquisition failed', { context, response });
    
    // Show user-friendly message based on TIP UI patterns
    if (response.conflictData) {
      this.showTipConflictDialog(context, response.conflictData);
    } else {
      this.showTipLockFailureDialog(context, response.message);
    }
  }

  private showTipConflictDialog(context: TipRecordContext, conflictData: any): void {
    // Integration with TIP's existing modal system
    const message = `The ${context.recordType} record ${context.recordId} has conflicting changes. ` +
                   `Another user (${conflictData.currentLockHolder}) has made changes since you last viewed this record.`;
    
    // Use TIP's existing notification system
    this.showTipNotification('Conflict Detected', message, 'warning');
  }

  private showTipLockFailureDialog(context: TipRecordContext, message: string): void {
    const fullMessage = `Unable to edit ${context.recordType} record ${context.recordId}: ${message}`;
    this.showTipNotification('Record Locked', fullMessage, 'error');
  }

  private showTipNotification(title: string, message: string, type: 'info' | 'warning' | 'error' = 'info'): void {
    // Integration with TIP's existing notification system
    // This would use the existing modal or toast notification system
    console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
    
    // If toastr is available (as seen in package.json)
    if (typeof (window as any).toastr !== 'undefined') {
      const toastr = (window as any).toastr;
      switch (type) {
        case 'error':
          toastr.error(message, title);
          break;
        case 'warning':
          toastr.warning(message, title);
          break;
        default:
          toastr.info(message, title);
      }
    }
  }

  private handleLockEvent(event: LockEvent): void {
    const context = this.currentContext$.value;
    
    if (!context || 
        event.recordId !== context.recordId || 
        event.recordType !== context.recordType) {
      return; // Event not for current context
    }

    switch (event.type) {
      case LockEventType.LOCK_ACQUIRED:
        this.handleLockAcquired(context, event);
        break;
      case LockEventType.LOCK_RELEASED:
        this.handleLockReleased(context, event);
        break;
      case LockEventType.LOCK_CONFLICT:
        this.handleLockConflict(context, event);
        break;
      case LockEventType.LOCK_EXPIRED:
        this.handleLockExpired(context, event);
        break;
    }
  }

  private handleLockAcquired(context: TipRecordContext, event: LockEvent): void {
    this.showTipNotification(
      'Lock Acquired',
      `You now have exclusive editing access to ${context.recordType} ${context.recordId}`,
      'info'
    );
  }

  private handleLockReleased(context: TipRecordContext, event: LockEvent): void {
    this.lockDebugService.logDebugInfo('INTEGRATION', 'Lock released for current context', { context, event });
  }

  private handleLockConflict(context: TipRecordContext, event: LockEvent): void {
    this.showTipNotification(
      'Editing Conflict',
      `Another user is also editing ${context.recordType} ${context.recordId}. Please refresh to see latest changes.`,
      'warning'
    );
  }

  private handleLockExpired(context: TipRecordContext, event: LockEvent): void {
    this.showTipNotification(
      'Session Expired',
      `Your editing session for ${context.recordType} ${context.recordId} has expired. Please save your changes and refresh.`,
      'warning'
    );
  }

  private setupBusinessUnitHandling(): void {
    // Monitor business unit changes which might affect lock permissions
    // This would integrate with TIP's business unit switching mechanism
  }

  private getCurrentUserId(): string {
    return window.localStorage.getItem('loginId') || 'anonymous';
  }

  private getCurrentBusinessUnit(): string {
    return window.localStorage.getItem('businessUnit') || 'default';
  }

  // Public API for integration with TIP components
  public getCurrentContext(): Observable<TipRecordContext | null> {
    return this.currentContext$.asObservable();
  }

  public isCurrentRecordLocked(): Observable<boolean> {
    return this.currentContext$.pipe(
      filter(context => !!context),
      switchMap(context => 
        this.lockStateService.isRecordLocked(context!.recordId, context!.recordType)
      )
    );
  }

  public isCurrentRecordLockedByUser(): Observable<boolean> {
    return this.currentContext$.pipe(
      filter(context => !!context),
      switchMap(context => 
        this.lockStateService.isRecordLockedByCurrentUser(context!.recordId, context!.recordType)
      )
    );
  }

  public async acquireLockForCurrentRecord(): Promise<boolean> {
    const context = this.currentContext$.value;
    if (!context) return false;

    try {
      const response = await this.lockStateService.acquireLock(context.recordId, context.recordType);
      return response.success;
    } catch (error) {
      this.lockDebugService.logError('INTEGRATION', 'Failed to acquire lock for current record', error);
      return false;
    }
  }

  public async releaseLockForCurrentRecord(): Promise<boolean> {
    const context = this.currentContext$.value;
    if (!context) return true;

    try {
      await this.lockStateService.releaseLock(context.recordId, context.recordType);
      return true;
    } catch (error) {
      this.lockDebugService.logError('INTEGRATION', 'Failed to release lock for current record', error);
      return false;
    }
  }

  public async extendLockForCurrentRecord(): Promise<boolean> {
    const context = this.currentContext$.value;
    if (!context) return false;

    try {
      const response = await this.lockStateService.extendLock(context.recordId, context.recordType);
      return response.success;
    } catch (error) {
      this.lockDebugService.logError('INTEGRATION', 'Failed to extend lock for current record', error);
      return false;
    }
  }

  // Method to manually set context (for testing or special cases)
  public setContext(context: TipRecordContext): void {
    this.updateCurrentContext(context);
  }

  // Method to clear context
  public clearContext(): void {
    const context = this.currentContext$.value;
    if (context) {
      this.releaseLockForContext(context);
    }
    this.currentContext$.next(null);
  }
}