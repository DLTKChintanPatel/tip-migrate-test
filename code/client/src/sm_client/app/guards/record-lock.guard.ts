import { Injectable } from '@angular/core';
import { Transition, HookResult } from '@uirouter/core';
import { RecordLockStateService, RecordIdentifier } from '../services/record-lock-state.service';

export interface LockableState {
  name: string;
  data?: {
    requiresLock?: boolean;
    autoAcquireLock?: boolean;
    moduleName?: string;
    recordIdParam?: string;
    businessUnitParam?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class RecordLockGuard {
  
  constructor(private lockStateService: RecordLockStateService) {}

  /**
   * UI-Router onBefore hook for checking lock requirements before state transition
   */
  onBefore = (transition: Transition): Promise<HookResult> => {
    return new Promise(async (resolve) => {
      const toState = transition.to();
      const toParams = transition.params();
      
      // Check if this state requires lock management
      if (!this.requiresLockManagement(toState)) {
        resolve(true);
        return;
      }
      
      try {
        const recordId = this.extractRecordIdentifier(toState, toParams);
        
        if (recordId) {
          // Initialize lock state for the record
          this.lockStateService.initializeLockState(recordId);
          
          // Auto-acquire lock if configured
          if (this.shouldAutoAcquireLock(toState)) {
            const acquired = await this.lockStateService.acquireLock(recordId);
            
            if (!acquired) {
              // Lock acquisition failed - let user proceed but show warning
              console.warn('Failed to acquire lock for record:', recordId);
            }
          }
        }
        
        resolve(true);
      } catch (error) {
        console.error('Error during lock guard processing:', error);
        resolve(true); // Allow navigation even if lock processing fails
      }
    });
  };

  /**
   * UI-Router onExit hook for releasing locks when leaving a state
   */
  onExit = (transition: Transition): Promise<HookResult> => {
    return new Promise(async (resolve) => {
      const fromState = transition.from();
      const fromParams = transition.params();
      
      // Check if this state had lock management
      if (!this.requiresLockManagement(fromState)) {
        resolve(true);
        return;
      }
      
      try {
        const recordId = this.extractRecordIdentifier(fromState, fromParams);
        
        if (recordId) {
          const currentLockState = this.lockStateService.getCurrentLockState(recordId);
          
          // Only release lock if current user owns it
          if (currentLockState?.isLocked && 
              currentLockState.lockOwner === this.getCurrentUser()) {
            
            // Check for unsaved changes (basic implementation)
            const hasUnsavedChanges = await this.checkForUnsavedChanges(transition);
            
            if (hasUnsavedChanges) {
              const userConfirmed = this.confirmNavigation();
              if (!userConfirmed) {
                resolve(false); // Cancel navigation
                return;
              }
            }
            
            // Release the lock
            await this.lockStateService.releaseLock(recordId, true);
          }
        }
        
        resolve(true);
      } catch (error) {
        console.error('Error during lock cleanup:', error);
        resolve(true); // Allow navigation even if cleanup fails
      }
    });
  };

  /**
   * Manual method to check if user can navigate away from a locked record
   */
  async canLeaveLockedRecord(recordId: RecordIdentifier): Promise<boolean> {
    const lockState = this.lockStateService.getCurrentLockState(recordId);
    
    if (!lockState?.isLocked || lockState.lockOwner !== this.getCurrentUser()) {
      return true; // No lock or not owned by current user
    }
    
    // Check for unsaved changes
    const hasUnsavedChanges = this.detectUnsavedChanges();
    
    if (hasUnsavedChanges) {
      return this.confirmNavigation();
    }
    
    return true;
  }

  /**
   * Setup UI-Router hooks for lock management
   */
  setupRouterHooks(router: any): void {
    // Register the onBefore hook for all transitions
    router.transitionService.onBefore({}, this.onBefore, { priority: 10 });
    
    // Register the onExit hook for all transitions
    router.transitionService.onExit({}, this.onExit, { priority: 10 });
  }

  private requiresLockManagement(state: any): boolean {
    return state?.data?.requiresLock === true;
  }

  private shouldAutoAcquireLock(state: any): boolean {
    return state?.data?.autoAcquireLock === true;
  }

  private extractRecordIdentifier(state: any, params: any): RecordIdentifier | null {
    const stateData = state?.data;
    
    if (!stateData?.moduleName) {
      return null;
    }
    
    const recordIdParam = stateData.recordIdParam || 'id';
    const businessUnitParam = stateData.businessUnitParam || 'businessUnit';
    
    const recordId = params[recordIdParam];
    const businessUnit = params[businessUnitParam] || this.getCurrentUserBusinessUnit();
    
    if (!recordId || !businessUnit) {
      return null;
    }
    
    return {
      moduleName: stateData.moduleName,
      recordId: parseInt(recordId, 10),
      businessUnit: businessUnit,
      recordType: stateData.recordType
    };
  }

  private async checkForUnsavedChanges(transition: Transition): Promise<boolean> {
    // This is a simplified check - in a real implementation, you would
    // integrate with form state management or dirty checking
    
    // Look for forms with unsaved changes
    const forms = document.querySelectorAll('form.tip-unsaved-changes');
    return forms.length > 0;
  }

  private detectUnsavedChanges(): boolean {
    // Check for elements with unsaved changes class
    const unsavedElements = document.querySelectorAll('.tip-unsaved-changes');
    return unsavedElements.length > 0;
  }

  private confirmNavigation(): boolean {
    const message = 'You have unsaved changes. Are you sure you want to leave this page?';
    return confirm(message);
  }

  private getCurrentUser(): string {
    try {
      return (window as any).tipUser?.loginId || 'unknown';
    } catch {
      return 'unknown';
    }
  }

  private getCurrentUserBusinessUnit(): string {
    try {
      return (window as any).tipUser?.businessUnit || 'MAIN';
    } catch {
      return 'MAIN';
    }
  }
}

// State configuration helper for defining lockable states
export function createLockableState(config: {
  name: string;
  url: string;
  component: any;
  requiresLock?: boolean;
  autoAcquireLock?: boolean;
  moduleName?: string;
  recordIdParam?: string;
  businessUnitParam?: string;
  abstract?: boolean;
}): any {
  return {
    name: config.name,
    url: config.url,
    component: config.component,
    abstract: config.abstract || false,
    data: {
      requiresLock: config.requiresLock || false,
      autoAcquireLock: config.autoAcquireLock || false,
      moduleName: config.moduleName,
      recordIdParam: config.recordIdParam || 'id',
      businessUnitParam: config.businessUnitParam || 'businessUnit'
    }
  };
}

// Example usage in state definitions:
/*
export const ncEditState = createLockableState({
  name: 'app.nonconformance.edit',
  url: '/edit/:id',
  component: NonconformanceEditComponent,
  requiresLock: true,
  autoAcquireLock: true,
  moduleName: 'NC',
  recordIdParam: 'id'
});
*/