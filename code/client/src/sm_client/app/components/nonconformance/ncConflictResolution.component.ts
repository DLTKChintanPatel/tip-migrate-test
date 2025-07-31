import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormLockState } from './ncFormLockManager.service';
import { SaveValidationResult } from '../../utils/ncFormLockValidation.util';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../common/notification/notification.service';
import { dateToFrmtDateDetailed } from '../../utils/dateUtils';

export interface ConflictResolutionEvent {
    action: 'REFRESH' | 'OVERRIDE' | 'SAVE_AS_NEW' | 'CANCEL' | 'CONTACT_USER' | 'RETRY';
    data?: any;
}

export interface ConflictData {
    ncsn: number;
    lockState: FormLockState;
    validationResult?: SaveValidationResult;
    conflictType: 'LOCK_CONFLICT' | 'DATA_CONFLICT' | 'SESSION_CONFLICT' | 'PERMISSION_CONFLICT';
    userChanges?: any;
    serverChanges?: any;
}

@Component({
    selector: 'nc-conflict-resolution',
    template: `
        <div class="conflict-resolution-container" *ngIf="showModal">
            <!-- Backdrop -->
            <div class="modal-backdrop fade show"></div>
            
            <!-- Modal -->
            <div class="modal fade show" style="display: block;" tabindex="-1" role="dialog">
                <div class="modal-dialog modal-lg" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h4 class="modal-title">
                                <i class="fa" [ngClass]="getConflictIcon()"></i>
                                {{ getConflictTitle() }}
                            </h4>
                            <button type="button" class="close" (click)="cancel()" aria-label="Close">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        
                        <div class="modal-body">
                            <!-- Conflict Summary -->
                            <div class="alert" [ngClass]="getAlertClass()">
                                <strong>{{ getConflictSummary() }}</strong>
                            </div>
                            
                            <!-- Lock Information -->
                            <div class="lock-info-panel" *ngIf="conflictData.lockState">
                                <h6><i class="fa fa-lock"></i> Lock Information</h6>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <label>Locked By:</label>
                                        <span>{{ conflictData.lockState.lockedByName || conflictData.lockState.lockedBy }}</span>
                                    </div>
                                    <div class="info-item" *ngIf="conflictData.lockState.lockMessage">
                                        <label>Lock Details:</label>
                                        <span>{{ conflictData.lockState.lockMessage }}</span>
                                    </div>
                                    <div class="info-item" *ngIf="conflictData.lockState.sessionId">
                                        <label>Session:</label>
                                        <span>{{ conflictData.lockState.sessionId }}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Data Conflict Information -->
                            <div class="data-conflict-panel" *ngIf="hasDataConflict()">
                                <h6><i class="fa fa-exclamation-triangle"></i> Data Conflicts Detected</h6>
                                <div class="conflict-comparison">
                                    <div class="conflict-side">
                                        <h7>Your Changes</h7>
                                        <div class="conflict-content">
                                            <pre>{{ formatConflictData(conflictData.userChanges) }}</pre>
                                        </div>
                                    </div>
                                    <div class="conflict-side">
                                        <h7>Server Changes</h7>
                                        <div class="conflict-content">
                                            <pre>{{ formatConflictData(conflictData.serverChanges) }}</pre>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Resolution Options -->
                            <div class="resolution-options">
                                <h6><i class="fa fa-wrench"></i> Resolution Options</h6>
                                
                                <div class="option-list">
                                    <!-- Refresh Option -->
                                    <div class="resolution-option" *ngIf="canRefresh()">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" 
                                                   id="optionRefresh" value="REFRESH" 
                                                   [(ngModel)]="selectedResolution">
                                            <label class="form-check-label" for="optionRefresh">
                                                <strong class="text-primary">
                                                    <i class="fa fa-refresh"></i> Refresh and Reload
                                                </strong>
                                            </label>
                                        </div>
                                        <div class="option-description">
                                            <span class="recommended-badge" *ngIf="isRecommended('REFRESH')">Recommended</span>
                                            <p>Load the latest data from the server. Your unsaved changes will be lost.</p>
                                            <small class="text-muted">
                                                <i class="fa fa-info-circle"></i>
                                                This is the safest option to ensure data consistency.
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <!-- Override Option -->
                                    <div class="resolution-option" *ngIf="canOverride()">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" 
                                                   id="optionOverride" value="OVERRIDE" 
                                                   [(ngModel)]="selectedResolution">
                                            <label class="form-check-label" for="optionOverride">
                                                <strong class="text-warning">
                                                    <i class="fa fa-key"></i> Take Control and Override
                                                </strong>
                                            </label>
                                        </div>
                                        <div class="option-description">
                                            <p>Transfer the lock to this session and save your changes.</p>
                                            <small class="text-warning">
                                                <i class="fa fa-warning"></i>
                                                This may overwrite changes made in your other session.
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <!-- Save as New Option -->
                                    <div class="resolution-option" *ngIf="canSaveAsNew()">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" 
                                                   id="optionSaveNew" value="SAVE_AS_NEW" 
                                                   [(ngModel)]="selectedResolution">
                                            <label class="form-check-label" for="optionSaveNew">
                                                <strong class="text-info">
                                                    <i class="fa fa-plus"></i> Save as New Record
                                                </strong>
                                            </label>
                                        </div>
                                        <div class="option-description">
                                            <p>Create a new NC record with your changes.</p>
                                            <small class="text-info">
                                                <i class="fa fa-info-circle"></i>
                                                This preserves both sets of changes but creates duplicates.
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <!-- Contact User Option -->
                                    <div class="resolution-option" *ngIf="canContactUser()">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" 
                                                   id="optionContact" value="CONTACT_USER" 
                                                   [(ngModel)]="selectedResolution">
                                            <label class="form-check-label" for="optionContact">
                                                <strong class="text-secondary">
                                                    <i class="fa fa-user"></i> Contact {{ conflictData.lockState.lockedByName }}
                                                </strong>
                                            </label>
                                        </div>
                                        <div class="option-description">
                                            <p>Reach out to coordinate changes before proceeding.</p>
                                            <small class="text-muted">
                                                <i class="fa fa-envelope"></i>
                                                Best for collaborative resolution of complex conflicts.
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <!-- Retry Later Option -->
                                    <div class="resolution-option">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" 
                                                   id="optionCancel" value="CANCEL" 
                                                   [(ngModel)]="selectedResolution">
                                            <label class="form-check-label" for="optionCancel">
                                                <strong class="text-secondary">
                                                    <i class="fa fa-clock-o"></i> Cancel and Retry Later
                                                </strong>
                                            </label>
                                        </div>
                                        <div class="option-description">
                                            <p>Keep your changes and try again later when the record is available.</p>
                                            <small class="text-muted">
                                                <i class="fa fa-info-circle"></i>
                                                Your changes will remain in the form.
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Additional Information -->
                            <div class="additional-info" *ngIf="getAdditionalInfo()">
                                <div class="alert alert-info">
                                    <i class="fa fa-lightbulb-o"></i>
                                    <strong>Tip:</strong> {{ getAdditionalInfo() }}
                                </div>
                            </div>
                        </div>
                        
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" (click)="cancel()">
                                <i class="fa fa-times"></i> Cancel
                            </button>
                            <button type="button" class="btn btn-primary" 
                                    (click)="applyResolution()" 
                                    [disabled]="!selectedResolution || isProcessing">
                                <i class="fa fa-check" *ngIf="!isProcessing"></i>
                                <i class="fa fa-spinner fa-spin" *ngIf="isProcessing"></i>
                                {{ isProcessing ? 'Processing...' : 'Apply Resolution' }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [`
        .conflict-resolution-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1050;
        }
        
        .lock-info-panel, .data-conflict-panel, .resolution-options {
            margin-bottom: 20px;
            padding: 15px;
            border: 1px solid #dee2e6;
            border-radius: 4px;
            background-color: #f8f9fa;
        }
        
        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 10px;
        }
        
        .info-item label {
            font-weight: bold;
            display: block;
            margin-bottom: 2px;
        }
        
        .conflict-comparison {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-top: 10px;
        }
        
        .conflict-side {
            border: 1px solid #dee2e6;
            border-radius: 4px;
            padding: 10px;
        }
        
        .conflict-side h7 {
            font-weight: bold;
            display: block;
            margin-bottom: 8px;
        }
        
        .conflict-content {
            background-color: #ffffff;
            padding: 8px;
            border-radius: 3px;
            max-height: 150px;
            overflow-y: auto;
        }
        
        .conflict-content pre {
            margin: 0;
            font-size: 12px;
        }
        
        .resolution-option {
            margin-bottom: 15px;
            padding: 12px;
            border: 1px solid #dee2e6;
            border-radius: 4px;
            background-color: #ffffff;
        }
        
        .resolution-option:hover {
            border-color: #007bff;
            background-color: #f8f9fa;
        }
        
        .option-description {
            margin-top: 8px;
            margin-left: 24px;
        }
        
        .option-description p {
            margin-bottom: 5px;
        }
        
        .recommended-badge {
            background-color: #28a745;
            color: white;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 11px;
            font-weight: bold;
            margin-right: 8px;
        }
        
        .additional-info {
            margin-top: 15px;
        }
        
        .fa-spin {
            animation: fa-spin 2s infinite linear;
        }
        
        @keyframes fa-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `]
})
export class NcConflictResolutionComponent implements OnInit {
    @Input() conflictData!: ConflictData;
    @Input() showModal: boolean = false;
    
    @Output() resolutionSelected = new EventEmitter<ConflictResolutionEvent>();
    @Output() modalClosed = new EventEmitter<void>();
    
    public selectedResolution: string = '';
    public isProcessing: boolean = false;
    
    constructor(
        private tipSharedService: TipSharedService,
        private notificationService: NotificationService
    ) {}
    
    ngOnInit(): void {
        if (this.conflictData) {
            this.selectedResolution = this.getDefaultResolution();
        }
    }
    
    private getDefaultResolution(): string {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return this.canRefresh() ? 'REFRESH' : 'CANCEL';
            case 'DATA_CONFLICT':
                return 'REFRESH';
            case 'SESSION_CONFLICT':
                return this.canOverride() ? 'OVERRIDE' : 'REFRESH';
            case 'PERMISSION_CONFLICT':
                return 'CONTACT_USER';
            default:
                return 'CANCEL';
        }
    }
    
    public getConflictIcon(): string {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return 'fa-lock text-warning';
            case 'DATA_CONFLICT':
                return 'fa-exclamation-triangle text-danger';
            case 'SESSION_CONFLICT':
                return 'fa-clone text-info';
            case 'PERMISSION_CONFLICT':
                return 'fa-ban text-danger';
            default:
                return 'fa-question-circle text-secondary';
        }
    }
    
    public getConflictTitle(): string {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return 'Record Lock Conflict';
            case 'DATA_CONFLICT':
                return 'Data Modification Conflict';
            case 'SESSION_CONFLICT':
                return 'Session Lock Conflict';
            case 'PERMISSION_CONFLICT':
                return 'Permission Conflict';
            default:
                return 'Conflict Resolution Required';
        }
    }
    
    public getAlertClass(): string {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return 'alert-warning';
            case 'DATA_CONFLICT':
                return 'alert-danger';
            case 'SESSION_CONFLICT':
                return 'alert-info';
            case 'PERMISSION_CONFLICT':
                return 'alert-danger';
            default:
                return 'alert-secondary';
        }
    }
    
    public getConflictSummary(): string {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return `This record is currently locked by ${this.conflictData.lockState.lockedByName || this.conflictData.lockState.lockedBy}. You cannot save your changes until the lock is resolved.`;
            case 'DATA_CONFLICT':
                return 'This record has been modified by another user since you started editing. Your changes conflict with the current server data.';
            case 'SESSION_CONFLICT':
                return 'You have this record open in another session. Choose how to handle the conflicting sessions.';
            case 'PERMISSION_CONFLICT':
                return 'You do not have sufficient permissions to modify this record at this time.';
            default:
                return 'A conflict has been detected that prevents your changes from being saved.';
        }
    }
    
    public hasDataConflict(): boolean {
        return this.conflictData.conflictType === 'DATA_CONFLICT' &&
               (this.conflictData.userChanges || this.conflictData.serverChanges);
    }
    
    public formatConflictData(data: any): string {
        if (!data) return 'No changes detected';
        
        if (typeof data === 'object') {
            return JSON.stringify(data, null, 2);
        }
        
        return String(data);
    }
    
    public canRefresh(): boolean {
        return true; // Refresh is always available
    }
    
    public canOverride(): boolean {
        return this.conflictData.conflictType === 'SESSION_CONFLICT' ||
               (this.conflictData.lockState?.lockedBy === this.conflictData.lockState?.lockedBy); // Would need user context
    }
    
    public canSaveAsNew(): boolean {
        return this.conflictData.conflictType !== 'PERMISSION_CONFLICT';
    }
    
    public canContactUser(): boolean {
        return this.conflictData.lockState?.lockedBy && 
               this.conflictData.lockState.lockedBy !== 'SYSTEM';
    }
    
    public isRecommended(action: string): boolean {
        const defaultResolution = this.getDefaultResolution();
        return action === defaultResolution;
    }
    
    public getAdditionalInfo(): string | null {
        switch (this.conflictData.conflictType) {
            case 'LOCK_CONFLICT':
                return 'Lock conflicts usually resolve quickly. Consider waiting a moment and trying again.';
            case 'DATA_CONFLICT':
                return 'Review both sets of changes carefully before deciding how to proceed.';
            case 'SESSION_CONFLICT':
                return 'Check your other browser tabs or windows for the same record.';
            default:
                return null;
        }
    }
    
    public async applyResolution(): Promise<void> {
        if (!this.selectedResolution) return;
        
        this.isProcessing = true;
        
        try {
            const event: ConflictResolutionEvent = {
                action: this.selectedResolution as any,
                data: {
                    ncsn: this.conflictData.ncsn,
                    conflictType: this.conflictData.conflictType,
                    lockState: this.conflictData.lockState
                }
            };
            
            // Emit the resolution event
            this.resolutionSelected.emit(event);
            
            // Close modal after short delay to allow processing
            setTimeout(() => {
                this.closeModal();
            }, 500);
            
        } catch (error) {
            console.error('Error applying resolution:', error);
            this.notificationService.showError('Failed to apply resolution');
        } finally {
            this.isProcessing = false;
        }
    }
    
    public cancel(): void {
        this.selectedResolution = '';
        this.closeModal();
    }
    
    private closeModal(): void {
        this.showModal = false;
        this.modalClosed.emit();
    }
}