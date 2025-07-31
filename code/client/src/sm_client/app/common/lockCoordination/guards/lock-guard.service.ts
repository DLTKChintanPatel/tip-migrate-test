import { Injectable } from '@angular/core';
import { CanActivate, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, switchMap, take, catchError } from 'rxjs/operators';
import { LockStateService } from '../services/lock-state.service';
import { LockStatus } from '../models/lock-state.model';
import { showModal } from '../../../utils/htmlComponentUtils';

export interface CanDeactivateComponent {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LockGuardService implements CanActivate, CanDeactivate<CanDeactivateComponent> {
  
  constructor(private lockStateService: LockStateService) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    
    // Extract record information from route parameters
    const recordId = route.params['id'] || route.queryParams['recordId'];
    const recordType = route.params['type'] || route.queryParams['recordType'] || this.extractRecordTypeFromRoute(route);

    if (!recordId || !recordType) {
      // If no record to lock, allow navigation
      return true;
    }

    return this.checkLockBeforeNavigation(recordId, recordType);
  }

  canDeactivate(
    component: CanDeactivateComponent,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    
    // Check if component has unsaved changes
    if (component.canDeactivate && !component.canDeactivate()) {
      return this.handleUnsavedChanges(currentRoute);
    }

    // Release any locks held by this route
    return this.releaseLockOnNavigation(currentRoute);
  }

  private checkLockBeforeNavigation(recordId: string, recordType: string): Observable<boolean> {
    return this.lockStateService.getLockState(recordId, recordType).pipe(
      take(1),
      switchMap(lockState => {
        if (!lockState) {
          // No existing lock, try to acquire
          return this.acquireLockForNavigation(recordId, recordType);
        }

        switch (lockState.lockStatus) {
          case LockStatus.AVAILABLE:
            return this.acquireLockForNavigation(recordId, recordType);
            
          case LockStatus.LOCKED:
            return this.handleLockedRecord(lockState, recordId, recordType);
            
          case LockStatus.CONFLICT:
            return this.handleConflictedRecord(lockState, recordId, recordType);
            
          case LockStatus.EXPIRED:
            return this.acquireLockForNavigation(recordId, recordType);
            
          default:
            return of(false);
        }
      }),
      catchError(error => {
        console.error('Lock guard error:', error);
        return this.showErrorDialog('Unable to check record lock status. Please try again.');
      })
    );
  }

  private acquireLockForNavigation(recordId: string, recordType: string): Observable<boolean> {
    return new Observable(observer => {
      this.lockStateService.acquireLock(recordId, recordType).then(response => {
        if (response.success) {
          observer.next(true);
        } else {
          this.showLockAcquisitionFailedDialog(response.message || 'Failed to acquire lock')
            .then(result => observer.next(result))
            .catch(() => observer.next(false));
        }
        observer.complete();
      }).catch(error => {
        console.error('Failed to acquire lock:', error);
        observer.next(false);
        observer.complete();
      });
    });
  }

  private handleLockedRecord(lockState: any, recordId: string, recordType: string): Observable<boolean> {
    const isCurrentUser = this.lockStateService.isRecordLockedByCurrentUser(recordId, recordType);
    
    return isCurrentUser.pipe(
      take(1),
      switchMap(isCurrent => {
        if (isCurrent) {
          // User already has the lock
          return of(true);
        } else {
          // Record locked by another user
          return this.showRecordLockedDialog(lockState.lockHolder, lockState.lockTimestamp);
        }
      })
    );
  }

  private handleConflictedRecord(lockState: any, recordId: string, recordType: string): Observable<boolean> {
    return this.showConflictResolutionDialog(lockState).pipe(
      switchMap(resolution => {
        if (resolution.proceed) {
          if (resolution.strategy) {
            this.lockStateService.resolveConflict(recordId, recordType, resolution.strategy, resolution.data);
          }
          return of(true);
        }
        return of(false);
      })
    );
  }

  private releaseLockOnNavigation(route: ActivatedRouteSnapshot): Observable<boolean> {
    const recordId = route.params['id'] || route.queryParams['recordId'];
    const recordType = route.params['type'] || route.queryParams['recordType'] || this.extractRecordTypeFromRoute(route);

    if (!recordId || !recordType) {
      return of(true);
    }

    return this.lockStateService.isRecordLockedByCurrentUser(recordId, recordType).pipe(
      take(1),
      switchMap(isLocked => {
        if (isLocked) {
          return new Observable(observer => {
            this.lockStateService.releaseLock(recordId, recordType).then(response => {
              observer.next(true);
              observer.complete();
            }).catch(error => {
              console.error('Failed to release lock:', error);
              observer.next(true); // Allow navigation even if release fails
              observer.complete();
            });
          });
        }
        return of(true);
      })
    );
  }

  private handleUnsavedChanges(route: ActivatedRouteSnapshot): Observable<boolean> {
    return this.showUnsavedChangesDialog().pipe(
      switchMap(result => {
        if (result.save) {
          // Trigger save operation
          return this.triggerSaveOperation(route);
        } else if (result.discard) {
          // Release lock and allow navigation
          return this.releaseLockOnNavigation(route);
        } else {
          // Cancel navigation
          return of(false);
        }
      })
    );
  }

  private triggerSaveOperation(route: ActivatedRouteSnapshot): Observable<boolean> {
    // This would integrate with the specific form/component save logic
    // For now, return true to allow navigation
    return of(true);
  }

  private extractRecordTypeFromRoute(route: ActivatedRouteSnapshot): string {
    // Extract record type from route path or configuration
    const routePath = route.routeConfig?.path || '';
    
    if (routePath.includes('nonconform')) return 'NC';
    if (routePath.includes('corrective')) return 'CA';
    if (routePath.includes('change')) return 'CH';
    if (routePath.includes('inspection')) return 'IP';
    if (routePath.includes('receiving')) return 'RI';
    
    return 'UNKNOWN';
  }

  private showRecordLockedDialog(lockHolder: string, lockTimestamp: number): Observable<boolean> {
    return new Observable(observer => {
      const lockTime = new Date(lockTimestamp).toLocaleString();
      const message = `This record is currently being edited by ${lockHolder} since ${lockTime}. 
                      You can view the record in read-only mode or wait for it to become available.`;
      
      showModal('Record Locked', message, [
        {
          text: 'View Read-Only',
          action: () => {
            observer.next(true); // Allow navigation in read-only mode
            observer.complete();
          }
        },
        {
          text: 'Wait and Retry',
          action: () => {
            // Retry after a delay
            setTimeout(() => {
              observer.next(false); // Block navigation, user can try again
              observer.complete();
            }, 2000);
          }
        },
        {
          text: 'Cancel',
          action: () => {
            observer.next(false);
            observer.complete();
          }
        }
      ]);
    });
  }

  private showConflictResolutionDialog(lockState: any): Observable<any> {
    return new Observable(observer => {
      const message = `This record has conflicting changes. How would you like to proceed?`;
      
      showModal('Conflict Detected', message, [
        {
          text: 'Merge Changes',
          action: () => {
            observer.next({ proceed: true, strategy: 'MERGE' });
            observer.complete();
          }
        },
        {
          text: 'Override with My Changes',
          action: () => {
            observer.next({ proceed: true, strategy: 'OVERWRITE' });
            observer.complete();
          }
        },
        {
          text: 'Discard My Changes',
          action: () => {
            observer.next({ proceed: true, strategy: 'DISCARD' });
            observer.complete();
          }
        },
        {
          text: 'Cancel',
          action: () => {
            observer.next({ proceed: false });
            observer.complete();
          }
        }
      ]);
    });
  }

  private showUnsavedChangesDialog(): Observable<any> {
    return new Observable(observer => {
      const message = 'You have unsaved changes. What would you like to do?';
      
      showModal('Unsaved Changes', message, [
        {
          text: 'Save and Continue',
          action: () => {
            observer.next({ save: true });
            observer.complete();
          }
        },
        {
          text: 'Discard Changes',
          action: () => {
            observer.next({ discard: true });
            observer.complete();
          }
        },
        {
          text: 'Cancel',
          action: () => {
            observer.next({ cancel: true });
            observer.complete();
          }
        }
      ]);
    });
  }

  private showLockAcquisitionFailedDialog(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      showModal('Lock Acquisition Failed', message, [
        {
          text: 'Retry',
          action: () => resolve(false) // Block navigation, user can retry
        },
        {
          text: 'View Read-Only',
          action: () => resolve(true) // Allow navigation in read-only mode
        },
        {
          text: 'Cancel',
          action: () => resolve(false)
        }
      ]);
    });
  }

  private showErrorDialog(message: string): Observable<boolean> {
    return new Observable(observer => {
      showModal('Error', message, [
        {
          text: 'OK',
          action: () => {
            observer.next(false);
            observer.complete();
          }
        }
      ]);
    });
  }
}