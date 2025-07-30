import { Component, OnInit } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { LockEventData } from '../../common/notification/realTimeNotificationService.service';
import { generateRecordLockInfoMessage } from '../../utils/recordLockUtils';

export interface LockConflictResolutionData {
    lockEvent: LockEventData;
    showRefreshOption: boolean;
    showForceOverrideOption: boolean;
    showWaitOption: boolean;
    escalationMode: boolean;
    timeRemaining?: number;
}

export type LockConflictAction = 'REFRESH' | 'FORCE_OVERRIDE' | 'WAIT' | 'CANCEL' | 'ESCALATE';

@Component({
    selector: 'lock-conflict-resolution',
    templateUrl: './lockConflictResolution.html',
    styleUrls: ['./lockConflictResolution.css']
})
export class LockConflictResolutionComponent implements OnInit {
    lockEvent: LockEventData;
    showRefreshOption: boolean = true;
    showForceOverrideOption: boolean = true;
    showWaitOption: boolean = true;
    escalationMode: boolean = false;
    timeRemaining?: number;
    
    onClose: Subject<LockConflictAction> = new Subject();
    vari: any[];
    
    private countdownInterval: any;

    constructor(
        public bsModalRef: BsModalRef,
        private angularDataService: AngularDataService
    ) {
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        this.startCountdown();
    }

    ngOnDestroy(): void {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }

    private startCountdown(): void {
        if (this.timeRemaining && this.timeRemaining > 0) {
            this.countdownInterval = setInterval(() => {
                this.timeRemaining!--;
                if (this.timeRemaining! <= 0) {
                    clearInterval(this.countdownInterval);
                    this.onAutoAction();
                }
            }, 1000);
        }
    }

    private onAutoAction(): void {
        if (this.escalationMode) {
            this.onEscalate();
        } else {
            this.onWait();
        }
    }

    get lockMessage(): string {
        return generateRecordLockInfoMessage(this.vari, this.lockEvent);
    }

    get modalTitle(): string {
        return this.escalationMode 
            ? this.getVariMessage('LOCK_CONFLICT_ESCALATION')
            : this.getVariMessage('LOCK_CONFLICT_RESOLUTION');
    }

    get lockIcon(): string {
        return this.escalationMode ? 'fa fa-exclamation-triangle text-danger' : 'fa fa-lock text-warning';
    }

    get timeRemainingText(): string {
        if (!this.timeRemaining || this.timeRemaining <= 0) {
            return '';
        }
        
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        
        if (minutes > 0) {
            return `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        return `${seconds}s`;
    }

    get conflictDescription(): string {
        if (this.escalationMode) {
            return this.getVariMessage('LOCK_CONFLICT_ESCALATION_DESCRIPTION')
                .replace('%1%', this.lockEvent.lockedByName || this.lockEvent.lockedBy || '')
                .replace('%2%', this.timeRemainingText);
        }
        
        return this.getVariMessage('LOCK_CONFLICT_DESCRIPTION');
    }

    onRefresh(): void {
        this.closeModal('REFRESH');
    }

    onForceOverride(): void {
        // Show additional confirmation for force override
        if (confirm(this.getVariMessage('FORCE_OVERRIDE_CONFIRMATION'))) {
            this.closeModal('FORCE_OVERRIDE');
        }
    }

    onWait(): void {
        this.closeModal('WAIT');
    }

    onCancel(): void {
        this.closeModal('CANCEL');
    }

    onEscalate(): void {
        this.closeModal('ESCALATE');
    }

    private closeModal(action: LockConflictAction): void {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
        
        this.onClose.next(action);
        this.bsModalRef.hide();
    }

    private getVariMessage(key: string): string {
        return this.vari && this.vari[0] && this.vari[0][key] ? this.vari[0][key] : key;
    }

    // Accessibility: Handle keyboard navigation
    onKeyDown(event: KeyboardEvent): void {
        switch (event.key) {
            case 'Escape':
                this.onCancel();
                break;
            case 'Enter':
                if (this.showRefreshOption) {
                    this.onRefresh();
                }
                break;
        }
    }
}