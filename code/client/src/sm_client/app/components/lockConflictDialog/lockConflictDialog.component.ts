import { Component, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { LockStateService, LockConflict } from '../../common/lockStateService/lockState.service';

@Component({
    selector: 'app-lock-conflict-dialog',
    templateUrl: './lockConflictDialog.html'
})
export class LockConflictDialogComponent implements OnInit, OnDestroy {
    @ViewChild('conflictModalTemplate', { static: true }) conflictModalTemplate: TemplateRef<any>;
    
    private conflictSubscription: Subscription;
    private modalRef: BsModalRef;
    
    currentConflict: LockConflict | null = null;
    isModalOpen = false;

    constructor(
        private lockStateService: LockStateService,
        private modalService: BsModalService
    ) {}

    ngOnInit(): void {
        this.conflictSubscription = this.lockStateService.getLockConflicts().subscribe(conflict => {
            this.handleConflict(conflict);
        });
    }

    private handleConflict(conflict: LockConflict): void {
        this.currentConflict = conflict;
        
        if (!this.isModalOpen) {
            this.showConflictDialog();
        }
    }

    private showConflictDialog(): void {
        this.isModalOpen = true;
        this.modalRef = this.modalService.show(this.conflictModalTemplate, {
            backdrop: 'static',
            keyboard: false,
            class: 'modal-lg lock-conflict-modal'
        });

        this.modalRef.onHidden.subscribe(() => {
            this.isModalOpen = false;
            this.currentConflict = null;
        });
    }

    get conflictTitle(): string {
        if (!this.currentConflict) return '';
        
        switch (this.currentConflict.conflictType) {
            case 'LOCK_EXISTS':
                return 'Record Already Locked';
            case 'VERSION_CONFLICT':
                return 'Version Conflict Detected';
            case 'SAVE_CONFLICT':
                return 'Save Conflict Detected';
            default:
                return 'Lock Conflict';
        }
    }

    get conflictMessage(): string {
        if (!this.currentConflict) return '';
        
        const recordInfo = `${this.currentConflict.recordType} ${this.currentConflict.recordId}`;
        const otherUser = this.currentConflict.lockingUser;
        
        switch (this.currentConflict.conflictType) {
            case 'LOCK_EXISTS':
                return `The ${recordInfo} is currently locked by ${otherUser}. You cannot modify this record until it is released.`;
            case 'VERSION_CONFLICT':
                return `The ${recordInfo} has been modified by ${otherUser} since you opened it. Your changes cannot be saved to prevent data loss.`;
            case 'SAVE_CONFLICT':
                return `Another user (${otherUser}) is attempting to save changes to ${recordInfo} while you have it open. Please refresh your view before continuing.`;
            default:
                return `There is a conflict with ${recordInfo} involving ${otherUser}.`;
        }
    }

    get conflictIcon(): string {
        if (!this.currentConflict) return 'fa fa-exclamation-triangle';
        
        switch (this.currentConflict.conflictType) {
            case 'LOCK_EXISTS':
                return 'fa fa-lock text-warning';
            case 'VERSION_CONFLICT':
                return 'fa fa-code-fork text-danger';
            case 'SAVE_CONFLICT':
                return 'fa fa-exclamation-triangle text-warning';
            default:
                return 'fa fa-exclamation-triangle';
        }
    }

    get lockDuration(): string {
        if (!this.currentConflict) return '';
        
        const now = new Date();
        const lockedAt = new Date(this.currentConflict.lockedAt);
        const diffMs = now.getTime() - lockedAt.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} minutes ago`;
        
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} hours ${diffMins % 60} minutes ago`;
        
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays} days ${diffHours % 24} hours ago`;
    }

    onRefreshAndContinue(): void {
        if (this.currentConflict) {
            // Trigger page refresh or data reload
            this.refreshCurrentView();
            this.closeModal();
        }
    }

    onDiscardChanges(): void {
        if (this.currentConflict) {
            // Emit event or call service to discard changes
            this.discardCurrentChanges();
            this.closeModal();
        }
    }

    onTryAgain(): void {
        if (this.currentConflict) {
            // Attempt to reacquire lock or retry save
            this.retryCurrentOperation();
            this.closeModal();
        }
    }

    onCancel(): void {
        this.closeModal();
    }

    private refreshCurrentView(): void {
        // Emit refresh event that parent components can listen to
        window.dispatchEvent(new CustomEvent('lockConflictRefresh', {
            detail: {
                recordId: this.currentConflict?.recordId,
                recordType: this.currentConflict?.recordType
            }
        }));
        
        // Alternative: reload the entire page
        // window.location.reload();
    }

    private discardCurrentChanges(): void {
        // Emit discard event that parent components can listen to
        window.dispatchEvent(new CustomEvent('lockConflictDiscard', {
            detail: {
                recordId: this.currentConflict?.recordId,
                recordType: this.currentConflict?.recordType
            }
        }));
    }

    private retryCurrentOperation(): void {
        // Emit retry event that parent components can listen to
        window.dispatchEvent(new CustomEvent('lockConflictRetry', {
            detail: {
                recordId: this.currentConflict?.recordId,
                recordType: this.currentConflict?.recordType
            }
        }));
    }

    private closeModal(): void {
        if (this.modalRef) {
            this.modalRef.hide();
        }
    }

    ngOnDestroy(): void {
        if (this.conflictSubscription) {
            this.conflictSubscription.unsubscribe();
        }
        
        if (this.modalRef) {
            this.modalRef.hide();
        }
    }
}