import { Injectable, OnDestroy } from '@angular/core';
import { NotificationService } from './notification.service';
import { AngularDataService } from '../dataservice/angularDataService.service';
import * as toastr from 'toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { generateRecordLockInfoMessage, createRecordLockSubscriptionTopic, RecordLockInfo } from '../../utils/recordLockUtils';
import MessageDialogBoxService from '../../components/messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../components/common/enums-angular';

export interface LockNotificationPreferences {
    showToasts: boolean;
    showBrowserNotifications: boolean;
    toastPosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
    toastTimeout: number;
    soundEnabled: boolean;
    escalationTimeoutMinutes: number;
}

export interface LockEventData {
    lockId: string;
    recordId: number;
    moduleName: string;
    businessUnit: string;
    lockAction: 'ACQUIRED' | 'RELEASED' | 'CONFLICT' | 'TIMEOUT';
    lockedBy?: string;
    lockedByName?: string;
    dateLocked?: string | Date;
    conflictMessage?: string;
}

export interface LockStatusIndicator {
    recordId: number;
    moduleName: string;
    businessUnit: string;
    isLocked: boolean;
    lockedBy?: string;
    lockedByName?: string;
    dateLocked?: string | Date;
    lockMessage?: string;
}

@Injectable({
    providedIn: 'root',
})
export class RealTimeNotificationService implements OnDestroy {
    private lockSubscriptions: Map<string, any> = new Map();
    private lockStatusIndicators: Map<string, LockStatusIndicator> = new Map();
    private escalationTimeouts: Map<string, any> = new Map();
    private notificationPreferences: LockNotificationPreferences;
    private vari: any[];

    constructor(
        private notificationService: NotificationService,
        private angularDataService: AngularDataService,
        private modalService: BsModalService,
        private messageDialogBoxService: MessageDialogBoxService
    ) {
        this.initializePreferences();
        this.setupToastrConfig();
        this.vari = this.angularDataService.returnLanguage();
        this.requestBrowserNotificationPermission();
    }

    private initializePreferences(): void {
        const savedPrefs = localStorage.getItem('lockNotificationPreferences');
        this.notificationPreferences = savedPrefs ? JSON.parse(savedPrefs) : {
            showToasts: true,
            showBrowserNotifications: true,
            toastPosition: 'top-right',
            toastTimeout: 5000,
            soundEnabled: true,
            escalationTimeoutMinutes: 5
        };
    }

    private setupToastrConfig(): void {
        toastr.options = {
            positionClass: `toast-${this.notificationPreferences.toastPosition}`,
            timeOut: this.notificationPreferences.toastTimeout,
            extendedTimeOut: 1000,
            closeButton: true,
            progressBar: true,
            showMethod: 'fadeIn',
            hideMethod: 'fadeOut',
            preventDuplicates: true,
            newestOnTop: true,
            tapToDismiss: true,
            escapeHtml: false
        };
    }

    private async requestBrowserNotificationPermission(): Promise<void> {
        if ('Notification' in window && Notification.permission === 'default') {
            await Notification.requestPermission();
        }
    }

    subscribeToLockEvents(moduleName: string, recordId: number, businessUnit: string, component: any): void {
        const topic = createRecordLockSubscriptionTopic(moduleName, recordId, businessUnit);
        const subscriptionKey = `${moduleName}_${recordId}_${businessUnit}`;

        if (this.lockSubscriptions.has(subscriptionKey)) {
            return;
        }

        const subscription = {
            topic,
            component: {
                ...component,
                onNotificationArrived: (data: any, topic: string) => {
                    this.handleLockNotification(data, topic, moduleName, recordId, businessUnit);
                    if (component.onNotificationArrived) {
                        component.onNotificationArrived(data, topic);
                    }
                }
            }
        };

        this.lockSubscriptions.set(subscriptionKey, subscription);
        this.notificationService.subscribe(topic, subscription.component);
    }

    unsubscribeFromLockEvents(moduleName: string, recordId: number, businessUnit: string): void {
        const subscriptionKey = `${moduleName}_${recordId}_${businessUnit}`;
        const subscription = this.lockSubscriptions.get(subscriptionKey);

        if (subscription) {
            this.notificationService.unsubscribe(subscription.topic, subscription.component);
            this.lockSubscriptions.delete(subscriptionKey);
            this.clearEscalationTimeout(subscriptionKey);
        }
    }

    private handleLockNotification(data: any, topic: string, moduleName: string, recordId: number, businessUnit: string): void {
        const lockEvent: LockEventData = {
            lockId: topic,
            recordId,
            moduleName,
            businessUnit,
            lockAction: data.lockAction || 'ACQUIRED',
            lockedBy: data.lockedBy,
            lockedByName: data.lockedByName,
            dateLocked: data.dateLocked,
            conflictMessage: data.conflictMessage
        };

        this.updateLockStatusIndicator(lockEvent);

        switch (lockEvent.lockAction) {
            case 'ACQUIRED':
                this.showLockAcquiredNotification(lockEvent);
                break;
            case 'RELEASED':
                this.showLockReleasedNotification(lockEvent);
                break;
            case 'CONFLICT':
                this.handleLockConflict(lockEvent);
                break;
            case 'TIMEOUT':
                this.handleLockTimeout(lockEvent);
                break;
        }
    }

    private updateLockStatusIndicator(lockEvent: LockEventData): void {
        const indicatorKey = `${lockEvent.moduleName}_${lockEvent.recordId}_${lockEvent.businessUnit}`;
        
        if (lockEvent.lockAction === 'RELEASED') {
            this.lockStatusIndicators.delete(indicatorKey);
        } else {
            const indicator: LockStatusIndicator = {
                recordId: lockEvent.recordId,
                moduleName: lockEvent.moduleName,
                businessUnit: lockEvent.businessUnit,
                isLocked: lockEvent.lockAction !== 'RELEASED',
                lockedBy: lockEvent.lockedBy,
                lockedByName: lockEvent.lockedByName,
                dateLocked: lockEvent.dateLocked,
                lockMessage: lockEvent.conflictMessage || generateRecordLockInfoMessage(this.vari, lockEvent as RecordLockInfo)
            };
            this.lockStatusIndicators.set(indicatorKey, indicator);
        }
    }

    private showLockAcquiredNotification(lockEvent: LockEventData): void {
        if (!this.notificationPreferences.showToasts) return;

        const message = this.getVariMessage('RECORD_LOCKED_BY_USER')
            .replace('%1%', lockEvent.lockedBy || '')
            .replace('%2%', lockEvent.lockedByName || '');

        toastr.info(message, this.getVariMessage('RECORD_LOCKED'), {
            iconClass: 'toast-info fa fa-lock'
        });

        this.showBrowserNotification(
            this.getVariMessage('RECORD_LOCKED'),
            message,
            'info'
        );

        if (this.notificationPreferences.soundEnabled) {
            this.playNotificationSound('info');
        }
    }

    private showLockReleasedNotification(lockEvent: LockEventData): void {
        if (!this.notificationPreferences.showToasts) return;

        const message = this.getVariMessage('RECORD_UNLOCKED_BY_USER')
            .replace('%1%', lockEvent.lockedBy || '')
            .replace('%2%', lockEvent.lockedByName || '');

        toastr.success(message, this.getVariMessage('RECORD_UNLOCKED'), {
            iconClass: 'toast-success fa fa-unlock'
        });

        this.showBrowserNotification(
            this.getVariMessage('RECORD_UNLOCKED'),
            message,
            'success'
        );

        if (this.notificationPreferences.soundEnabled) {
            this.playNotificationSound('success');
        }
    }

    private handleLockConflict(lockEvent: LockEventData): void {
        if (this.notificationPreferences.showToasts) {
            const message = lockEvent.conflictMessage || 
                this.getVariMessage('RECORD_LOCK_CONFLICT')
                    .replace('%1%', lockEvent.lockedBy || '')
                    .replace('%2%', lockEvent.lockedByName || '');

            toastr.warning(message, this.getVariMessage('LOCK_CONFLICT'), {
                iconClass: 'toast-warning fa fa-exclamation-triangle',
                timeOut: 0,
                extendedTimeOut: 0,
                tapToDismiss: false,
                closeButton: true
            });
        }

        this.showBrowserNotification(
            this.getVariMessage('LOCK_CONFLICT'),
            lockEvent.conflictMessage || this.getVariMessage('RECORD_LOCK_CONFLICT'),
            'warning'
        );

        if (this.notificationPreferences.soundEnabled) {
            this.playNotificationSound('warning');
        }

        this.scheduleConflictEscalation(lockEvent);
        this.showLockConflictModal(lockEvent);
    }

    private handleLockTimeout(lockEvent: LockEventData): void {
        if (this.notificationPreferences.showToasts) {
            const message = this.getVariMessage('RECORD_LOCK_TIMEOUT')
                .replace('%1%', lockEvent.lockedBy || '')
                .replace('%2%', lockEvent.lockedByName || '');

            toastr.error(message, this.getVariMessage('LOCK_TIMEOUT'), {
                iconClass: 'toast-error fa fa-clock-o',
                timeOut: 0,
                extendedTimeOut: 0,
                tapToDismiss: false,
                closeButton: true
            });
        }

        this.showBrowserNotification(
            this.getVariMessage('LOCK_TIMEOUT'),
            this.getVariMessage('RECORD_LOCK_TIMEOUT'),
            'error'
        );

        if (this.notificationPreferences.soundEnabled) {
            this.playNotificationSound('error');
        }
    }

    private scheduleConflictEscalation(lockEvent: LockEventData): void {
        const escalationKey = `${lockEvent.moduleName}_${lockEvent.recordId}_${lockEvent.businessUnit}`;
        
        this.clearEscalationTimeout(escalationKey);

        const timeout = setTimeout(() => {
            this.showLockConflictEscalationModal(lockEvent);
        }, this.notificationPreferences.escalationTimeoutMinutes * 60 * 1000);

        this.escalationTimeouts.set(escalationKey, timeout);
    }

    private clearEscalationTimeout(escalationKey: string): void {
        const timeout = this.escalationTimeouts.get(escalationKey);
        if (timeout) {
            clearTimeout(timeout);
            this.escalationTimeouts.delete(escalationKey);
        }
    }

    private showLockConflictModal(lockEvent: LockEventData): void {
        const message = generateRecordLockInfoMessage(this.vari, lockEvent as RecordLockInfo);
        const refreshMessage = this.getVariMessage('RECORD_LOCK_REFRESH_PROMPT');
        const fullMessage = `${message}\n\n${refreshMessage}`;

        this.messageDialogBoxService.show(
            fullMessage,
            MESSAGE_DIALOG_BOX.YESNOCANCEL,
            this.getVariMessage('LOCK_CONFLICT_RESOLUTION'),
            { isHtmlMessage: false }
        ).then(result => {
            switch (result) {
                case 'YES':
                    this.handleRefreshAndContinue(lockEvent);
                    break;
                case 'NO':
                    this.handleForceOverride(lockEvent);
                    break;
                case 'CANCEL':
                    break;
            }
        });
    }

    private showLockConflictEscalationModal(lockEvent: LockEventData): void {
        const message = this.getVariMessage('RECORD_LOCK_ESCALATION_MESSAGE')
            .replace('%1%', lockEvent.lockedByName || lockEvent.lockedBy || '')
            .replace('%2%', this.notificationPreferences.escalationTimeoutMinutes.toString());

        this.messageDialogBoxService.show(
            message,
            MESSAGE_DIALOG_BOX.YESNO,
            this.getVariMessage('LOCK_CONFLICT_ESCALATION'),
            { isHtmlMessage: false }
        ).then(result => {
            if (result === 'YES') {
                this.handleEscalatedOverride(lockEvent);
            }
        });
    }

    private handleRefreshAndContinue(lockEvent: LockEventData): void {
        window.location.reload();
    }

    private handleForceOverride(lockEvent: LockEventData): void {
        const warningMessage = this.getVariMessage('FORCE_OVERRIDE_WARNING');
        this.messageDialogBoxService.show(
            warningMessage,
            MESSAGE_DIALOG_BOX.YESNO,
            this.getVariMessage('CONFIRM_FORCE_OVERRIDE')
        ).then(result => {
            if (result === 'YES') {
                this.executeForceOverride(lockEvent);
            }
        });
    }

    private handleEscalatedOverride(lockEvent: LockEventData): void {
        this.executeForceOverride(lockEvent);
    }

    private executeForceOverride(lockEvent: LockEventData): void {
        const lockTopic = createRecordLockSubscriptionTopic(
            lockEvent.moduleName, 
            lockEvent.recordId, 
            lockEvent.businessUnit
        );
        
        this.notificationService.ws.send(`/app/forceUnlock/${lockTopic}`, {}, JSON.stringify({
            moduleName: lockEvent.moduleName,
            recordId: lockEvent.recordId,
            businessUnit: lockEvent.businessUnit,
            action: 'FORCE_UNLOCK'
        }));
    }

    private showBrowserNotification(title: string, message: string, type: 'info' | 'success' | 'warning' | 'error'): void {
        if (!this.notificationPreferences.showBrowserNotifications || 
            !('Notification' in window) || 
            Notification.permission !== 'granted') {
            return;
        }

        const iconMap = {
            info: '/images/icons/info.png',
            success: '/images/icons/success.png',
            warning: '/images/icons/warning.png',
            error: '/images/icons/error.png'
        };

        new Notification(title, {
            body: message,
            icon: iconMap[type],
            tag: `lock-notification-${type}`,
            requireInteraction: type === 'error' || type === 'warning'
        });
    }

    private playNotificationSound(type: 'info' | 'success' | 'warning' | 'error'): void {
        const audio = new Audio();
        const soundMap = {
            info: '/sounds/notification-info.mp3',
            success: '/sounds/notification-success.mp3',
            warning: '/sounds/notification-warning.mp3',
            error: '/sounds/notification-error.mp3'
        };
        
        audio.src = soundMap[type];
        audio.volume = 0.3;
        audio.play().catch(() => {
            // Ignore audio play errors (user interaction required)
        });
    }

    getLockStatusIndicator(moduleName: string, recordId: number, businessUnit: string): LockStatusIndicator | null {
        const indicatorKey = `${moduleName}_${recordId}_${businessUnit}`;
        return this.lockStatusIndicators.get(indicatorKey) || null;
    }

    getAllLockStatusIndicators(): LockStatusIndicator[] {
        return Array.from(this.lockStatusIndicators.values());
    }

    updateNotificationPreferences(preferences: Partial<LockNotificationPreferences>): void {
        this.notificationPreferences = { ...this.notificationPreferences, ...preferences };
        localStorage.setItem('lockNotificationPreferences', JSON.stringify(this.notificationPreferences));
        this.setupToastrConfig();
    }

    getNotificationPreferences(): LockNotificationPreferences {
        return { ...this.notificationPreferences };
    }

    private getVariMessage(key: string): string {
        return this.vari && this.vari[0] && this.vari[0][key] ? this.vari[0][key] : key;
    }

    ngOnDestroy(): void {
        this.lockSubscriptions.forEach(subscription => {
            this.notificationService.unsubscribe(subscription.topic, subscription.component);
        });
        this.lockSubscriptions.clear();

        this.escalationTimeouts.forEach(timeout => {
            clearTimeout(timeout);
        });
        this.escalationTimeouts.clear();

        this.lockStatusIndicators.clear();
    }
}