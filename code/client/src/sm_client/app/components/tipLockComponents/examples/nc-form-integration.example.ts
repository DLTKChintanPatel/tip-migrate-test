/**
 * Example: How to integrate lock management with existing NC forms
 * 
 * This example shows how to modify the existing nonconformance component
 * to use the new lock management system.
 */

import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { RecordLockWebSocketService } from '../../../services/record-lock-websocket.service';
import { TipLockStatusIndicatorComponent } from '../tip-lock-status-indicator/tip-lock-status-indicator.component';
import { TipLockConflictModalComponent } from '../tip-lock-conflict-modal/tip-lock-conflict-modal.component';
import { UserData } from '../../../common/user/user';

@Component({
  selector: 'app-nc-form-integration-example',
  template: `
    <!-- Example 1: Using the Lock Manager Directive (Recommended) -->
    <div class="nc-form" 
         tipLockManager 
         [recordId]="ncRecord.ncsn?.toString()" 
         moduleCode="NC" 
         [businessUnit]="ncRecord.businessUnit"
         [userData]="userData"
         [autoAcquireLock]="true"
         [showLockIndicator]="true"
         (tipLockRefreshRequested)="onLockRefreshRequested($event)">
      
      <!-- Regular NC form content -->
      <div class="row">
        <div class="col-md-6">
          <label for="ncNumber" class="form-label">NC Number</label>
          <input type="text" 
                 class="form-control" 
                 id="ncNumber"
                 [(ngModel)]="ncRecord.ncNumber"
                 readonly>
        </div>
        
        <div class="col-md-6">
          <label for="ncDate" class="form-label">NC Date</label>
          <input type="date" 
                 class="form-control" 
                 id="ncDate"
                 [(ngModel)]="ncRecord.ncDate">
        </div>
      </div>
      
      <div class="row">
        <div class="col-12">
          <label for="ncDescription" class="form-label">Description</label>
          <textarea class="form-control" 
                    id="ncDescription" 
                    rows="4"
                    [(ngModel)]="ncRecord.description"></textarea>
        </div>
      </div>
      
      <!-- Form actions -->
      <div class="form-actions mt-3">
        <button type="button" 
                class="btn btn-primary"
                (click)="saveNC()"
                [disabled]="!canSave()">
          Save
        </button>
        
        <button type="button" 
                class="btn btn-secondary tip-lock-allowed"
                (click)="cancelEdit()">
          Cancel
        </button>
        
        <button type="button" 
                class="btn btn-info tip-lock-allowed"
                (click)="showLockHistory()">
          <i class="fa fa-history"></i>
          Lock History
        </button>
      </div>
    </div>

    <!-- Example 2: Manual Lock Management (Advanced) -->
    <div class="nc-form-manual" *ngIf="useManualLockManagement">
      
      <!-- Manual lock status indicator -->
      <tip-lock-status-indicator
        [config]="{
          recordId: ncRecord.ncsn?.toString(),
          moduleCode: 'NC',
          businessUnit: ncRecord.businessUnit,
          position: 'top-right',
          showDetails: true
        }"
        [userData]="userData">
      </tip-lock-status-indicator>
      
      <!-- Form with individual field protection -->
      <div class="row">
        <div class="col-md-6">
          <label for="manualNcNumber" class="form-label">NC Number</label>
          <input type="text" 
                 class="form-control" 
                 id="manualNcNumber"
                 tipLockProtected
                 [recordId]="ncRecord.ncsn?.toString()"
                 moduleCode="NC"
                 [businessUnit]="ncRecord.businessUnit"
                 protectionMode="readonly"
                 [(ngModel)]="ncRecord.ncNumber">
        </div>
        
        <div class="col-md-6">
          <label for="manualNcDate" class="form-label">NC Date</label>
          <input type="date" 
                 class="form-control" 
                 id="manualNcDate"
                 tipLockProtected
                 [recordId]="ncRecord.ncsn?.toString()"
                 moduleCode="NC"
                 [businessUnit]="ncRecord.businessUnit"
                 protectionMode="disable"
                 [(ngModel)]="ncRecord.ncDate">
        </div>
      </div>
      
      <!-- Critical fields that should be hidden when locked -->
      <div class="row">
        <div class="col-12">
          <button type="button" 
                  class="btn btn-danger"
                  tipLockProtected
                  [recordId]="ncRecord.ncsn?.toString()"
                  moduleCode="NC"
                  [businessUnit]="ncRecord.businessUnit"
                  protectionMode="hide"
                  (click)="deleteNC()">
            Delete NC
          </button>
        </div>
      </div>
      
      <!-- Manual lock controls -->
      <div class="manual-lock-controls mt-3">
        <button type="button" 
                class="btn btn-outline-primary btn-sm"
                (click)="acquireLock()"
                [disabled]="isLockedByCurrentUser">
          <i class="fa fa-lock"></i>
          Acquire Lock
        </button>
        
        <button type="button" 
                class="btn btn-outline-secondary btn-sm"
                (click)="releaseLock()"
                [disabled]="!isLockedByCurrentUser">
          <i class="fa fa-unlock"></i>
          Release Lock
        </button>
        
        <button type="button" 
                class="btn btn-outline-info btn-sm"
                (click)="refreshLock()"
                [disabled]="!isLockedByCurrentUser">
          <i class="fa fa-refresh"></i>
          Refresh Lock
        </button>
      </div>
    </div>

    <!-- Lock conflict modal -->
    <tip-lock-conflict-modal
      [isVisible]="showConflictModal"
      [conflictInfo]="currentConflict"
      [allowOverride]="userCanOverride"
      [allowReadOnly]="true"
      (onResolution)="handleConflictResolution($event)"
      (onClose)="showConflictModal = false">
    </tip-lock-conflict-modal>

    <!-- Lock history modal -->
    <div class="modal fade" 
         [class.show]="showHistoryModal" 
         [style.display]="showHistoryModal ? 'block' : 'none'"
         *ngIf="showHistoryModal">
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Lock History - NC {{ ncRecord.ncNumber }}</h5>
            <button type="button" 
                    class="btn-close" 
                    (click)="showHistoryModal = false">
            </button>
          </div>
          <div class="modal-body">
            <tip-lock-history-audit
              [recordId]="ncRecord.ncsn?.toString()"
              moduleCode="NC"
              [businessUnit]="ncRecord.businessUnit"
              [showFilters]="true"
              [autoRefresh]="true">
            </tip-lock-history-audit>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./nc-form-integration.example.scss']
})
export class NcFormIntegrationExampleComponent implements OnInit, OnDestroy {
  
  // Existing NC properties
  ncRecord: any = {
    ncsn: 12345,
    ncNumber: 'NC-2025-001',
    ncDate: new Date(),
    description: 'Sample nonconformance description',
    businessUnit: 'BU01'
  };
  
  userData: UserData | null = null;
  
  // Lock management properties
  useManualLockManagement = false;
  isLockedByCurrentUser = false;
  showConflictModal = false;
  showHistoryModal = false;
  currentConflict: any = null;
  userCanOverride = false;
  
  private lockStatusSubscription: Subscription | null = null;
  private conflictSubscription: Subscription | null = null;

  constructor(
    private lockWebSocketService: RecordLockWebSocketService
  ) {}

  ngOnInit(): void {
    this.initializeLockManagement();
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  private initializeLockManagement(): void {
    // Set user data
    this.userData = this.getCurrentUser();
    this.lockWebSocketService.setUserData(this.userData);

    // Subscribe to lock status for manual management
    if (this.useManualLockManagement) {
      this.lockStatusSubscription = this.lockWebSocketService.lockStatus$.subscribe(() => {
        this.updateLockStatus();
      });

      this.conflictSubscription = this.lockWebSocketService.lockConflicts$.subscribe(conflict => {
        if (this.isRelevantConflict(conflict)) {
          this.handleLockConflict(conflict);
        }
      });
    }
  }

  private getCurrentUser(): UserData {
    // This would get the current user from your authentication service
    return {
      login: 'current.user',
      sessionId: 'sess123',
      businessUnit: 'BU01',
      isAdmin: false
    } as UserData;
  }

  private updateLockStatus(): void {
    this.isLockedByCurrentUser = this.lockWebSocketService.isRecordLockedByCurrentUser(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );
  }

  private isRelevantConflict(conflict: any): boolean {
    return conflict.recordId === this.ncRecord.ncsn?.toString() && 
           conflict.moduleCode === 'NC';
  }

  private handleLockConflict(conflict: any): void {
    this.currentConflict = conflict;
    this.showConflictModal = true;
  }

  // Event handlers
  onLockRefreshRequested(event: any): void {
    console.log('Lock refresh requested:', event.detail);
    // Refresh the NC data from the server
    this.refreshNCData();
  }

  handleConflictResolution(resolution: any): void {
    console.log('Conflict resolution:', resolution);
    
    switch (resolution.resolution) {
      case 'refresh':
        this.refreshNCData();
        break;
      case 'override':
        this.forceLockAcquisition();
        break;
      case 'readonly':
        this.setReadOnlyMode();
        break;
    }
    
    this.showConflictModal = false;
  }

  // Manual lock management methods
  acquireLock(): void {
    this.lockWebSocketService.acquireLock(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );
  }

  releaseLock(): void {
    this.lockWebSocketService.releaseLock(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );
  }

  refreshLock(): void {
    this.lockWebSocketService.refreshLock(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );
  }

  // NC form methods
  canSave(): boolean {
    const isLocked = this.lockWebSocketService.isRecordLocked(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );
    
    const isLockedByCurrentUser = this.lockWebSocketService.isRecordLockedByCurrentUser(
      this.ncRecord.ncsn?.toString(),
      'NC',
      this.ncRecord.businessUnit
    );

    // Can save if not locked or locked by current user
    return !isLocked || isLockedByCurrentUser;
  }

  saveNC(): void {
    if (!this.canSave()) {
      alert('Cannot save: Record is locked by another user');
      return;
    }

    // Perform save operation
    console.log('Saving NC:', this.ncRecord);
    
    // After successful save, refresh lock
    this.refreshLock();
  }

  cancelEdit(): void {
    // Release lock when canceling
    if (this.isLockedByCurrentUser) {
      this.releaseLock();
    }
    
    // Navigate away or reset form
    console.log('Canceling NC edit');
  }

  deleteNC(): void {
    if (!this.canSave()) {
      alert('Cannot delete: Record is locked by another user');
      return;
    }

    const confirmation = confirm('Are you sure you want to delete this NC?');
    if (confirmation) {
      console.log('Deleting NC:', this.ncRecord.ncsn);
      // Implement delete logic
    }
  }

  showLockHistory(): void {
    this.showHistoryModal = true;
  }

  // Helper methods
  private refreshNCData(): void {
    // Implement NC data refresh from server
    console.log('Refreshing NC data from server');
  }

  private forceLockAcquisition(): void {
    // Force acquire lock (admin only)
    this.acquireLock();
  }

  private setReadOnlyMode(): void {
    // Set form to read-only mode
    console.log('Setting form to read-only mode');
  }

  private cleanup(): void {
    if (this.lockStatusSubscription) {
      this.lockStatusSubscription.unsubscribe();
    }
    if (this.conflictSubscription) {
      this.conflictSubscription.unsubscribe();
    }

    // Release lock if held
    if (this.isLockedByCurrentUser) {
      this.releaseLock();
    }
  }
}