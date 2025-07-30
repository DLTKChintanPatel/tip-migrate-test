import { Component, Input, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { RealTimeNotificationService, LockStatusIndicator } from '../../common/notification/realTimeNotificationService.service';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'lock-status-indicator',
    templateUrl: './lockStatusIndicator.html',
    styleUrls: ['./lockStatusIndicator.css']
})
export class LockStatusIndicatorComponent implements OnInit, OnDestroy {
    @Input() moduleName: string;
    @Input() recordId: number;
    @Input() businessUnit: string;
    @Input() showTooltip: boolean = true;
    @Input() size: 'small' | 'medium' | 'large' = 'medium';
    @Input() position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'inline' = 'top-right';

    lockStatus: LockStatusIndicator | null = null;
    vari: any[];
    private statusUpdateSubscription: Subscription;

    constructor(
        private realTimeNotificationService: RealTimeNotificationService,
        private angularDataService: AngularDataService,
        private cdr: ChangeDetectorRef
    ) {
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        this.updateLockStatus();
        this.subscribeToLockEvents();
        
        // Set up periodic status check every 30 seconds
        this.statusUpdateSubscription = setInterval(() => {
            this.updateLockStatus();
        }, 30000);
    }

    ngOnDestroy(): void {
        this.realTimeNotificationService.unsubscribeFromLockEvents(
            this.moduleName, 
            this.recordId, 
            this.businessUnit
        );

        if (this.statusUpdateSubscription) {
            clearInterval(this.statusUpdateSubscription);
        }
    }

    private subscribeToLockEvents(): void {
        const component = {
            name: `LockStatusIndicator_${this.moduleName}_${this.recordId}_${this.businessUnit}`,
            onNotificationArrived: (data: any, topic: string) => {
                this.updateLockStatus();
                this.cdr.detectChanges();
            }
        };

        this.realTimeNotificationService.subscribeToLockEvents(
            this.moduleName,
            this.recordId,
            this.businessUnit,
            component
        );
    }

    private updateLockStatus(): void {
        this.lockStatus = this.realTimeNotificationService.getLockStatusIndicator(
            this.moduleName,
            this.recordId,
            this.businessUnit
        );
    }

    get isLocked(): boolean {
        return this.lockStatus?.isLocked || false;
    }

    get lockTooltip(): string {
        if (!this.lockStatus || !this.showTooltip) {
            return '';
        }

        if (!this.isLocked) {
            return this.getVariMessage('RECORD_AVAILABLE');
        }

        return this.lockStatus.lockMessage || 
               this.getVariMessage('RECORD_LOCKED_BY_USER')
                   .replace('%1%', this.lockStatus.lockedBy || '')
                   .replace('%2%', this.lockStatus.lockedByName || '');
    }

    get iconClass(): string {
        const baseClass = 'lock-status-icon';
        const sizeClass = `lock-status-${this.size}`;
        const statusClass = this.isLocked ? 'locked' : 'unlocked';
        
        return `${baseClass} ${sizeClass} ${statusClass}`;
    }

    get containerClass(): string {
        const baseClass = 'lock-status-container';
        const positionClass = `lock-status-${this.position}`;
        
        return `${baseClass} ${positionClass}`;
    }

    get lockIcon(): string {
        return this.isLocked ? 'fa fa-lock' : 'fa fa-unlock-alt';
    }

    get lockColor(): string {
        return this.isLocked ? '#dc3545' : '#28a745';
    }

    private getVariMessage(key: string): string {
        return this.vari && this.vari[0] && this.vari[0][key] ? this.vari[0][key] : key;
    }

    onIndicatorClick(): void {
        if (this.lockStatus && this.isLocked) {
            // Show detailed lock information
            const message = this.lockTooltip;
            // You could emit an event here or show a modal with more details
            console.log('Lock status clicked:', message);
        }
    }
}