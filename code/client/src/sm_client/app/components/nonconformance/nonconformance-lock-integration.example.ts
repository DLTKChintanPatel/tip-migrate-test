// EXAMPLE: Integration of Record Lock Management with Nonconformance Component
// This file shows how to integrate the lock management system into existing components

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { RecordLockStateService, RecordIdentifier, OptimisticLockEvent } from '../../services/record-lock-state.service';
import { NonconformanceService } from './nonconformance.service';

@Component({
  selector: 'app-nonconformance-with-locks',
  template: `
    <!-- Global lock conflict notifications -->
    <tip-lock-conflict-notification></tip-lock-conflict-notification>
    
    <div class="nonconformance-container">
      <!-- Header with lock status -->
      <div class="card-header d-flex justify-content-between align-items-center">
        <h4>Nonconformance #{{ ncData?.ncnumber }}</h4>
        <tip-lock-status-indicator 
          [recordId]="recordId" 
          [showAutoRefresh]="true">
        </tip-lock-status-indicator>
      </div>
      
      <!-- Form with optimistic locking -->
      <form 
        class="nonconformance-form"
        [tipOptimisticLock]="recordId"
        [optimisticLockVersion]="ncData?.version"
        [autoAcquireLock]="true"
        [preventEditWhenLocked]="true"
        (lockStateChange)="onLockStateChange($event)"
        (lockAcquired)="onLockAcquired($event)"
        (lockConflict)="onLockConflict($event)">
        
        <!-- Identification Section -->
        <div class="card mb-3">
          <div class="card-header">
            <h5>Identification</h5>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label for="ncType">NC Type</label>
                  <select 
                    id="ncType" 
                    name="ncType" 
                    class="form-control"
                    [(ngModel)]="ncData.ncType">
                    <option *ngFor="let type of ncTypes" [value]="type.value">
                      {{ type.label }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label for="priority">Priority</label>
                  <select 
                    id="priority" 
                    name="priority" 
                    class="form-control"
                    [(ngModel)]="ncData.priority">
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div class="form-group">
              <label for="description">Description</label>
              <textarea 
                id="description" 
                name="description" 
                class="form-control" 
                rows="3"
                [(ngModel)]="ncData.description">
              </textarea>
            </div>
          </div>
        </div>
        
        <!-- Discrepancy Section -->
        <div class="card mb-3">
          <div class="card-header">
            <h5>Discrepancy Details</h5>
          </div>
          <div class="card-body">
            <div class="form-group">
              <label for="discrepancyDescription">Discrepancy Description</label>
              <textarea 
                id="discrepancyDescription" 
                name="discrepancyDescription" 
                class="form-control" 
                rows="4"
                [(ngModel)]="ncData.discrepancyDescription">
              </textarea>
            </div>
            
            <div class="row">
              <div class="col-md-6">
                <div class="form-group">
                  <label for="detectedBy">Detected By</label>
                  <input 
                    type="text" 
                    id="detectedBy" 
                    name="detectedBy" 
                    class="form-control"
                    [(ngModel)]="ncData.detectedBy">
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-group">
                  <label for="detectedDate">Detected Date</label>
                  <input 
                    type="date" 
                    id="detectedDate" 
                    name="detectedDate" 
                    class="form-control"
                    [(ngModel)]="ncData.detectedDate">
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Action Buttons with Lock-aware States -->
        <div class="card-footer">
          <div class="btn-group" role="group">
            <button 
              type="button" 
              class="btn btn-primary btn-save"
              [class.can-save]="canSave"
              [class.cannot-save]="!canSave"
              [class.has-conflicts]="hasLockConflicts"
              [disabled]="!canSave || saving"
              (click)="saveRecord()">
              <i class="fa fa-save" [class.fa-spin]="saving"></i>
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
            
            <button 
              type="button" 
              class="btn btn-secondary"
              [disabled]="!hasLock"
              (click)="resetForm()">
              <i class="fa fa-undo"></i>
              Reset
            </button>
            
            <button 
              type="button" 
              class="btn btn-info"
              (click)="refreshRecord()">
              <i class="fa fa-refresh"></i>
              Refresh
            </button>
            
            <button 
              type="button" 
              class="btn btn-warning"
              *ngIf="hasLock"
              (click)="releaseLock()">
              <i class="fa fa-unlock"></i>
              Release Lock
            </button>
          </div>
          
          <!-- Lock Status Message -->
          <div class="mt-2" *ngIf="lockStateMessage">
            <small class="text-muted">
              <i class="fa fa-info-circle"></i>
              {{ lockStateMessage }}
            </small>
          </div>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .nonconformance-container {
      position: relative;
    }
    
    .btn-save.can-save {
      background-color: #28a745;
      border-color: #28a745;
    }
    
    .btn-save.cannot-save {
      background-color: #6c757d;
      border-color: #6c757d;
    }
    
    .btn-save.has-conflicts {
      background-color: #ffc107;
      border-color: #ffc107;
      color: #212529;
    }
  `]
})
export class NonconformanceWithLocksComponent implements OnInit, OnDestroy {
  recordId: RecordIdentifier = {
    moduleName: 'NC',
    recordId: 0, // Will be set from route params
    businessUnit: '' // Will be set from user data
  };
  
  ncData: any = {};
  ncTypes: any[] = [];
  
  canSave: boolean = false;
  hasLock: boolean = false;
  hasLockConflicts: boolean = false;
  lockStateMessage: string = '';
  saving: boolean = false;
  
  private destroy$ = new Subject<void>();
  
  constructor(
    private nonconformanceService: NonconformanceService,
    private lockStateService: RecordLockStateService
  ) {}
  
  ngOnInit() {
    // Initialize from route parameters
    this.initializeRecordId();
    
    // Load initial data
    this.loadNcData();
    this.loadNcTypes();
    
    // Listen for force refresh events from conflict notifications
    document.addEventListener('tip-force-refresh-record', (event: any) => {
      if (this.isMatchingRecord(event.detail.recordId)) {
        this.forceRefreshRecord();
      }
    });
  }
  
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    
    // Clean up event listeners
    document.removeEventListener('tip-force-refresh-record', () => {});
  }
  
  onLockStateChange(event: OptimisticLockEvent): void {
    this.canSave = event.canSave;
    this.hasLock = event.lockState.isLocked && 
                   event.lockState.lockOwner === this.getCurrentUser();
    this.hasLockConflicts = event.lockState.conflictDetected || false;
    this.lockStateMessage = event.message || '';
    
    console.log('Lock state changed:', event);
  }
  
  onLockAcquired(lockState: any): void {
    console.log('Lock acquired successfully:', lockState);
    this.showNotification('Lock acquired - you can now edit this record', 'success');
  }
  
  onLockConflict(lockState: any): void {
    console.log('Lock conflict detected:', lockState);
    this.showNotification('Lock conflict detected - check notifications', 'warning');
  }
  
  async saveRecord(): Promise<void> {
    if (!this.canSave || this.saving) return;
    
    this.saving = true;
    
    try {
      // Use the optimistic lock directive's save method
      const optimisticLockDirective = this.getOptimisticLockDirective();
      
      if (optimisticLockDirective) {
        await optimisticLockDirective.saveWithOptimisticLock(async () => {
          return await this.performSave();
        });
      } else {
        // Fallback to manual check
        const canSave = await this.lockStateService.canSaveRecord(
          this.recordId, 
          this.ncData.version
        );
        
        if (!canSave) {
          throw new Error('Cannot save: Record lock conflict detected');
        }
        
        await this.performSave();
      }
      
      this.showNotification('Record saved successfully', 'success');
      
    } catch (error) {
      console.error('Save failed:', error);
      this.showNotification('Save failed: ' + error.message, 'error');
    } finally {
      this.saving = false;
    }
  }
  
  async performSave(): Promise<any> {
    // Prepare save request
    const saveRequest = {
      ...this.ncData,
      businessUnit: this.recordId.businessUnit,
      ncnumber: this.recordId.recordId
    };
    
    // Call the actual save service
    const result = await this.nonconformanceService.saveNcIdentification(saveRequest).toPromise();
    
    if (result && result.success) {
      // Update local data with server response
      this.ncData = { ...this.ncData, ...result.data };
      return result;
    } else {
      throw new Error(result?.message || 'Save operation failed');
    }
  }
  
  resetForm(): void {
    const optimisticLockDirective = this.getOptimisticLockDirective();
    if (optimisticLockDirective) {
      optimisticLockDirective.resetForm();
    } else {
      // Manual reset
      this.loadNcData();
    }
  }
  
  async refreshRecord(): Promise<void> {
    await this.lockStateService.refreshLockStatus(this.recordId);
    await this.loadNcData();
    this.showNotification('Record refreshed', 'info');
  }
  
  async forceRefreshRecord(): Promise<void> {
    // Force refresh even if there are unsaved changes
    await this.loadNcData();
    this.showNotification('Record data has been refreshed from server', 'info');
  }
  
  async releaseLock(): Promise<void> {
    const released = await this.lockStateService.releaseLock(this.recordId);
    if (released) {
      this.showNotification('Lock released successfully', 'info');
    } else {
      this.showNotification('Failed to release lock', 'error');
    }
  }
  
  private async loadNcData(): Promise<void> {
    try {
      const request = {
        businessUnit: this.recordId.businessUnit,
        ncnumber: this.recordId.recordId
      };
      
      const result = await this.nonconformanceService.getNcRecord(request).toPromise();
      
      if (result && result.success) {
        this.ncData = result.data;
      }
    } catch (error) {
      console.error('Error loading NC data:', error);
      this.showNotification('Error loading record data', 'error');
    }
  }
  
  private async loadNcTypes(): Promise<void> {
    try {
      const result = await this.nonconformanceService.getNcTypeList().toPromise();
      if (result && result.success) {
        this.ncTypes = result.data;
      }
    } catch (error) {
      console.error('Error loading NC types:', error);
    }
  }
  
  private initializeRecordId(): void {
    // This would typically come from route parameters and user service
    // Example:
    // this.recordId.recordId = +this.route.snapshot.params['id'];
    // this.recordId.businessUnit = this.userService.getCurrentUser().businessUnit;
    
    // For now, using placeholder values
    this.recordId.recordId = 12345; // From route
    this.recordId.businessUnit = 'MAIN'; // From user service
  }
  
  private getOptimisticLockDirective(): any {
    // In a real implementation, you would get a reference to the directive
    // This is a placeholder for the example
    return null;
  }
  
  private getCurrentUser(): string {
    try {
      return (window as any).tipUser?.loginId || 'unknown';
    } catch {
      return 'unknown';
    }
  }
  
  private isMatchingRecord(recordId: RecordIdentifier): boolean {
    return recordId.moduleName === this.recordId.moduleName &&
           recordId.recordId === this.recordId.recordId &&
           recordId.businessUnit === this.recordId.businessUnit;
  }
  
  private showNotification(message: string, type: 'success' | 'error' | 'warning' | 'info'): void {
    // Integrate with your existing notification system
    console.log(`${type.toUpperCase()}: ${message}`);
    // Example: this.toastr[type](message);
  }
}