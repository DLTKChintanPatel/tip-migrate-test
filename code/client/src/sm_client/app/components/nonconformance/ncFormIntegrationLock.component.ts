import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { Subscription } from 'rxjs';
import { NcFormLockManagerService, FormLockState, FormLockEvent } from './ncFormLockManager.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../common/notification/notification.service';

@Component({
    selector: 'nc-form-integration-lock',
    template: `
        <div class="nc-form-lock-container" *ngIf="showLockIndicator">
            <!-- Lock Status Indicator -->
            <div class="lock-status-bar" [ngClass]="getLockStatusClass()">
                <div class="lock-status-content">
                    <i class="lock-icon" [ngClass]="getLockIconClass()"></i>
                    <span class="lock-message">{{ getLockStatusMessage() }}</span>
                    
                    <!-- Action Buttons -->
                    <div class="lock-actions" *ngIf="showLockActions()">
                        <button class="btn btn-sm btn-warning" 
                                *ngIf="canRefresh()" 
                                (click)="refreshLockStatus()"
                                [disabled]="isRefreshing">
                            <i class="fa fa-refresh" [class.fa-spin]="isRefreshing"></i>
                            {{ isRefreshing ? 'Refreshing...' : 'Refresh' }}
                        </button>
                        
                        <button class="btn btn-sm btn-primary" 
                                *ngIf="canTakeControl()" 
                                (click)="takeControl()"
                                [disabled]="isProcessing">
                            <i class="fa fa-key"></i>
                            Take Control
                        </button>
                        
                        <button class="btn btn-sm btn-danger" 
                                *ngIf="canReleaseLock()" 
                                (click)="releaseLock()"
                                [disabled]="isProcessing">
                            <i class="fa fa-unlock"></i>
                            Release Lock
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Conflict Resolution Modal -->
            <div class="modal fade" id="lockConflictModal" tabindex="-1" role="dialog" *ngIf="showConflictModal">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h4 class="modal-title">
                                <i class="fa fa-exclamation-triangle text-warning"></i>
                                Record Lock Conflict
                            </h4>
                        </div>
                        <div class="modal-body">
                            <div class="alert alert-warning">
                                <strong>Warning:</strong> This record has been modified by another user or session.
                            </div>
                            <p>{{ conflictMessage }}</p>
                            <div class="conflict-options">
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" 
                                           id="optionRefresh" value="refresh" 
                                           [(ngModel)]="conflictResolution">
                                    <label class="form-check-label" for="optionRefresh">
                                        <strong>Refresh form data</strong> - Load the latest changes (recommended)
                                    </label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" 
                                           id="optionOverride" value="override" 
                                           [(ngModel)]="conflictResolution">
                                    <label class="form-check-label" for="optionOverride">
                                        <strong>Override changes</strong> - Continue with your changes (may lose other user's updates)
                                    </label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" 
                                           id="optionCancel" value="cancel" 
                                           [(ngModel)]="conflictResolution">
                                    <label class="form-check-label" for="optionCancel">
                                        <strong>Cancel</strong> - Don't save changes now
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" (click)="cancelConflictResolution()">
                                Cancel
                            </button>
                            <button type="button" class="btn btn-primary" 
                                    (click)="resolveConflict()" 
                                    [disabled]="!conflictResolution">
                                Apply Resolution
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [`
        .nc-form-lock-container {
            position: relative;
            z-index: 1000;
        }
        
        .lock-status-bar {
            padding: 8px 16px;
            border-radius: 4px;
            margin-bottom: 10px;
            border-left: 4px solid transparent;
            transition: all 0.3s ease;
        }
        
        .lock-status-bar.locked-by-self {
            background-color: #d4edda;
            border-left-color: #28a745;
            color: #155724;
        }
        
        .lock-status-bar.locked-by-other {
            background-color: #f8d7da;
            border-left-color: #dc3545;
            color: #721c24;
        }
        
        .lock-status-bar.session-conflict {
            background-color: #fff3cd;
            border-left-color: #ffc107;
            color: #856404;
        }
        
        .lock-status-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .lock-icon {
            font-size: 16px;
        }
        
        .lock-message {
            flex: 1;
            font-weight: 500;
        }
        
        .lock-actions {
            display: flex;
            gap: 8px;
        }
        
        .conflict-options {
            margin-top: 15px;
        }
        
        .form-check {
            margin-bottom: 10px;
        }
        
        .form-check-label {
            margin-left: 5px;
        }
        
        .alert {
            margin-bottom: 15px;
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
export class NcFormIntegrationLockComponent implements OnInit, OnDestroy {
    @Input() ncsn: number = 0;
    @Input() userData: any;
    @Input() vari: any;
    @Input() autoAcquireLock: boolean = true;
    @Input() showLockIndicator: boolean = true;
    
    @Output() lockStateChanged = new EventEmitter<FormLockState>();
    @Output() lockEventOccurred = new EventEmitter<FormLockEvent>();
    @Output() refreshRequested = new EventEmitter<void>();
    @Output() saveBlocked = new EventEmitter<string>();
    
    public currentLockState: FormLockState = { isLocked: false, canEdit: false };
    public isProcessing: boolean = false;
    public isRefreshing: boolean = false;
    public showConflictModal: boolean = false;
    public conflictMessage: string = '';
    public conflictResolution: string = '';
    
    private subscriptions: Subscription[] = [];
    
    constructor(
        private lockManager: NcFormLockManagerService,
        private tipSharedService: TipSharedService,
        private notificationService: NotificationService
    ) {}
    
    ngOnInit(): void {
        this.initializeLockSubscriptions();
        
        if (this.autoAcquireLock && this.ncsn) {
            this.acquireLock();
        }
    }
    
    ngOnDestroy(): void {
        this.subscriptions.forEach(sub => sub.unsubscribe());
        this.releaseLock();
    }
    
    private initializeLockSubscriptions(): void {
        // Subscribe to lock state changes
        const lockStateSub = this.lockManager.lockState$.subscribe(state => {
            this.currentLockState = state;
            this.lockStateChanged.emit(state);
        });
        
        // Subscribe to lock events
        const lockEventSub = this.lockManager.lockEvents$.subscribe(event => {
            this.handleLockEvent(event);
            this.lockEventOccurred.emit(event);
        });
        
        this.subscriptions.push(lockStateSub, lockEventSub);
    }
    
    private handleLockEvent(event: FormLockEvent): void {
        switch (event.type) {
            case 'ACQUIRED':
                this.notificationService.showSuccess('Form lock acquired successfully');
                break;
                
            case 'RELEASED':
                this.notificationService.showInfo('Form lock released');
                break;
                
            case 'CONFLICT':
                this.handleLockConflict(event);
                break;
                
            case 'REFRESH_REQUIRED':
                this.handleRefreshRequired(event);
                break;
                
            case 'EXPIRED':
                this.notificationService.showWarning('Form lock has expired');
                break;
        }
    }
    
    private handleLockConflict(event: FormLockEvent): void {
        this.conflictMessage = event.message || 'A lock conflict has occurred';
        this.showConflictModal = true;
        this.conflictResolution = 'refresh'; // Default to refresh
    }
    
    private handleRefreshRequired(event: FormLockEvent): void {
        this.notificationService.showWarning('Form data may be outdated. Consider refreshing.');
    }
    
    public async acquireLock(): Promise<void> {
        if (!this.ncsn || !this.userData) return;
        
        this.isProcessing = true;
        try {
            await this.lockManager.acquireFormLock(this.ncsn, this.userData, this.vari);
        } catch (error) {
            this.notificationService.showError('Failed to acquire form lock');
        } finally {
            this.isProcessing = false;
        }
    }
    
    public async releaseLock(): Promise<void> {
        if (!this.userData) return;
        
        this.isProcessing = true;
        try {
            await this.lockManager.releaseFormLock(this.userData);
        } catch (error) {
            this.notificationService.showError('Failed to release form lock');
        } finally {
            this.isProcessing = false;
        }
    }
    
    public async refreshLockStatus(): Promise<void> {
        if (!this.ncsn || !this.userData) return;
        
        this.isRefreshing = true;
        try {
            await this.lockManager.checkLockStatus(this.ncsn, this.userData, this.vari);
        } catch (error) {
            this.notificationService.showError('Failed to refresh lock status');
        } finally {
            this.isRefreshing = false;
        }
    }
    
    public async takeControl(): Promise<void> {
        if (!this.ncsn || !this.userData) return;
        
        this.isProcessing = true;
        try {
            const success = await this.lockManager.handleLockConflict(this.ncsn, this.userData, this.vari);
            if (success) {
                this.notificationService.showSuccess('Lock control acquired');
            } else {
                this.notificationService.showWarning('Failed to acquire lock control');
            }
        } catch (error) {
            this.notificationService.showError('Error acquiring lock control');
        } finally {
            this.isProcessing = false;
        }
    }
    
    public validateSaveOperation(): boolean {
        if (!this.currentLockState.canEdit) {
            const message = this.currentLockState.isLocked 
                ? 'Cannot save: Record is locked by another user'
                : 'Cannot save: No edit lock acquired';
            
            this.saveBlocked.emit(message);
            this.notificationService.showError(message);
            return false;
        }
        
        return true;
    }
    
    public resolveConflict(): void {
        switch (this.conflictResolution) {
            case 'refresh':
                this.refreshRequested.emit();
                break;
                
            case 'override':
                // Allow save to proceed with override
                break;
                
            case 'cancel':
                // Do nothing, just close modal
                break;
        }
        
        this.cancelConflictResolution();
    }
    
    public cancelConflictResolution(): void {
        this.showConflictModal = false;
        this.conflictMessage = '';
        this.conflictResolution = '';
    }
    
    // Template helper methods
    public getLockStatusClass(): string {
        if (!this.currentLockState.isLocked) return '';
        
        if (this.currentLockState.lockedInOtherSession) {
            return 'session-conflict';
        } else if (this.currentLockState.canEdit) {
            return 'locked-by-self';
        } else {
            return 'locked-by-other';
        }
    }
    
    public getLockIconClass(): string {
        if (!this.currentLockState.isLocked) return 'fa fa-unlock text-success';
        
        if (this.currentLockState.canEdit) {
            return 'fa fa-lock text-success';
        } else {
            return 'fa fa-lock text-danger';
        }
    }
    
    public getLockStatusMessage(): string {
        if (!this.currentLockState.isLocked || !this.currentLockState.lockMessage) {
            return 'Form is ready for editing';
        }
        
        return this.currentLockState.lockMessage;
    }
    
    public showLockActions(): boolean {
        return this.currentLockState.isLocked || this.isProcessing;
    }
    
    public canRefresh(): boolean {
        return this.currentLockState.isLocked;
    }
    
    public canTakeControl(): boolean {
        return this.currentLockState.isLocked && 
               this.currentLockState.lockedInOtherSession === true;
    }
    
    public canReleaseLock(): boolean {
        return this.currentLockState.isLocked && this.currentLockState.canEdit;
    }
}