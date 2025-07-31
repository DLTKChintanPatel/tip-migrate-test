import { Component, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { LockStateService } from '../../common/lockStateService/lockState.service';

@Component({
    selector: 'app-refresh-prompt-dialog',
    templateUrl: './refreshPromptDialog.html'
})
export class RefreshPromptDialogComponent implements OnInit, OnDestroy {
    @ViewChild('refreshModalTemplate', { static: true }) refreshModalTemplate: TemplateRef<any>;
    
    private refreshSubscription: Subscription;
    private modalRef: BsModalRef;
    
    currentPrompt: {recordId: string, recordType: string} | null = null;
    isModalOpen = false;
    autoRefreshCountdown = 30; // 30 seconds countdown
    private countdownInterval: any;

    constructor(
        private lockStateService: LockStateService,
        private modalService: BsModalService
    ) {}

    ngOnInit(): void {
        this.refreshSubscription = this.lockStateService.getRefreshPrompts().subscribe(prompt => {
            this.handleRefreshPrompt(prompt);
        });
    }

    private handleRefreshPrompt(prompt: {recordId: string, recordType: string}): void {
        this.currentPrompt = prompt;
        
        if (!this.isModalOpen) {
            this.showRefreshDialog();
        }
    }

    private showRefreshDialog(): void {
        this.isModalOpen = true;
        this.autoRefreshCountdown = 30;
        
        this.modalRef = this.modalService.show(this.refreshModalTemplate, {
            backdrop: 'static',
            keyboard: false,
            class: 'modal-md refresh-prompt-modal'
        });

        this.modalRef.onHidden.subscribe(() => {
            this.isModalOpen = false;
            this.currentPrompt = null;
            this.clearCountdown();
        });

        this.startCountdown();
    }

    private startCountdown(): void {
        this.countdownInterval = setInterval(() => {
            this.autoRefreshCountdown--;
            
            if (this.autoRefreshCountdown <= 0) {
                this.onAutoRefresh();
            }
        }, 1000);
    }

    private clearCountdown(): void {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
    }

    get recordDisplayName(): string {
        if (!this.currentPrompt) return '';
        return `${this.currentPrompt.recordType} ${this.currentPrompt.recordId}`;
    }

    onRefreshNow(): void {
        this.clearCountdown();
        this.refreshCurrentView();
        this.closeModal();
    }

    onContinueWithoutRefresh(): void {
        this.clearCountdown();
        this.closeModal();
        
        // Emit event indicating user chose to continue without refresh
        window.dispatchEvent(new CustomEvent('refreshPromptIgnored', {
            detail: {
                recordId: this.currentPrompt?.recordId,
                recordType: this.currentPrompt?.recordType
            }
        }));
    }

    onAutoRefresh(): void {
        this.clearCountdown();
        this.refreshCurrentView();
        this.closeModal();
    }

    private refreshCurrentView(): void {
        // Emit refresh event that parent components can listen to
        window.dispatchEvent(new CustomEvent('refreshPromptAccepted', {
            detail: {
                recordId: this.currentPrompt?.recordId,
                recordType: this.currentPrompt?.recordType,
                autoRefresh: this.autoRefreshCountdown <= 0
            }
        }));
        
        // Alternative: reload the entire page
        // window.location.reload();
    }

    private closeModal(): void {
        if (this.modalRef) {
            this.modalRef.hide();
        }
    }

    ngOnDestroy(): void {
        if (this.refreshSubscription) {
            this.refreshSubscription.unsubscribe();
        }
        
        this.clearCountdown();
        
        if (this.modalRef) {
            this.modalRef.hide();
        }
    }
}