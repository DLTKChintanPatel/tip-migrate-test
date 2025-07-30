import { Component, OnInit } from '@angular/core';
import { RealTimeNotificationService, LockNotificationPreferences } from '../../common/notification/realTimeNotificationService.service';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../common/enums-angular';

@Component({
    selector: 'notification-preferences',
    templateUrl: './notificationPreferences.html',
    styleUrls: ['./notificationPreferences.css']
})
export class NotificationPreferencesComponent implements OnInit {
    preferences: LockNotificationPreferences;
    originalPreferences: LockNotificationPreferences;
    vari: any[];

    toastPositionOptions = [
        { value: 'top-right', label: 'TOP_RIGHT' },
        { value: 'top-left', label: 'TOP_LEFT' },
        { value: 'bottom-right', label: 'BOTTOM_RIGHT' },
        { value: 'bottom-left', label: 'BOTTOM_LEFT' },
        { value: 'top-center', label: 'TOP_CENTER' },
        { value: 'bottom-center', label: 'BOTTOM_CENTER' }
    ];

    timeoutOptions = [
        { value: 2000, label: '2_SECONDS' },
        { value: 3000, label: '3_SECONDS' },
        { value: 5000, label: '5_SECONDS' },
        { value: 10000, label: '10_SECONDS' },
        { value: 0, label: 'NO_TIMEOUT' }
    ];

    escalationTimeoutOptions = [
        { value: 1, label: '1_MINUTE' },
        { value: 2, label: '2_MINUTES' },
        { value: 5, label: '5_MINUTES' },
        { value: 10, label: '10_MINUTES' },
        { value: 15, label: '15_MINUTES' },
        { value: 30, label: '30_MINUTES' }
    ];

    constructor(
        private realTimeNotificationService: RealTimeNotificationService,
        private angularDataService: AngularDataService,
        private messageDialogBoxService: MessageDialogBoxService
    ) {
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        this.loadPreferences();
    }

    private loadPreferences(): void {
        this.preferences = { ...this.realTimeNotificationService.getNotificationPreferences() };
        this.originalPreferences = { ...this.preferences };
    }

    onSave(): void {
        this.realTimeNotificationService.updateNotificationPreferences(this.preferences);
        this.originalPreferences = { ...this.preferences };
        
        this.messageDialogBoxService.show(
            this.getVariMessage('PREFERENCES_SAVED_SUCCESSFULLY'),
            MESSAGE_DIALOG_BOX.OK
        );
    }

    onCancel(): void {
        if (this.hasChanges()) {
            this.messageDialogBoxService.show(
                this.getVariMessage('DISCARD_CHANGES_CONFIRMATION'),
                MESSAGE_DIALOG_BOX.YESNO
            ).then(result => {
                if (result === 'YES') {
                    this.preferences = { ...this.originalPreferences };
                }
            });
        }
    }

    onReset(): void {
        this.messageDialogBoxService.show(
            this.getVariMessage('RESET_TO_DEFAULT_CONFIRMATION'),
            MESSAGE_DIALOG_BOX.YESNO
        ).then(result => {
            if (result === 'YES') {
                this.preferences = {
                    showToasts: true,
                    showBrowserNotifications: true,
                    toastPosition: 'top-right',
                    toastTimeout: 5000,
                    soundEnabled: true,
                    escalationTimeoutMinutes: 5
                };
            }
        });
    }

    onTestToastNotification(): void {
        import('toastr').then(toastr => {
            toastr.info(
                this.getVariMessage('TEST_NOTIFICATION_MESSAGE'),
                this.getVariMessage('TEST_NOTIFICATION_TITLE'),
                {
                    positionClass: `toast-${this.preferences.toastPosition}`,
                    timeOut: this.preferences.toastTimeout,
                    closeButton: true,
                    progressBar: true
                }
            );
        });
    }

    onTestBrowserNotification(): void {
        if (!('Notification' in window)) {
            this.messageDialogBoxService.show(
                this.getVariMessage('BROWSER_NOTIFICATIONS_NOT_SUPPORTED'),
                MESSAGE_DIALOG_BOX.OK
            );
            return;
        }

        if (Notification.permission === 'denied') {
            this.messageDialogBoxService.show(
                this.getVariMessage('BROWSER_NOTIFICATIONS_DENIED'),
                MESSAGE_DIALOG_BOX.OK
            );
            return;
        }

        if (Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    this.showTestBrowserNotification();
                }
            });
        } else {
            this.showTestBrowserNotification();
        }
    }

    private showTestBrowserNotification(): void {
        new Notification(
            this.getVariMessage('TEST_NOTIFICATION_TITLE'),
            {
                body: this.getVariMessage('TEST_BROWSER_NOTIFICATION_MESSAGE'),
                icon: '/images/icons/info.png',
                tag: 'test-notification'
            }
        );
    }

    onTestSound(): void {
        const audio = new Audio('/sounds/notification-info.mp3');
        audio.volume = 0.3;
        audio.play().catch(() => {
            this.messageDialogBoxService.show(
                this.getVariMessage('SOUND_PLAYBACK_ERROR'),
                MESSAGE_DIALOG_BOX.OK
            );
        });
    }

    hasChanges(): boolean {
        return JSON.stringify(this.preferences) !== JSON.stringify(this.originalPreferences);
    }

    get browserNotificationStatus(): string {
        if (!('Notification' in window)) {
            return this.getVariMessage('NOT_SUPPORTED');
        }
        
        switch (Notification.permission) {
            case 'granted':
                return this.getVariMessage('ENABLED');
            case 'denied':
                return this.getVariMessage('DENIED');
            case 'default':
                return this.getVariMessage('NOT_REQUESTED');
            default:
                return this.getVariMessage('UNKNOWN');
        }
    }

    get browserNotificationStatusClass(): string {
        if (!('Notification' in window) || Notification.permission === 'denied') {
            return 'text-danger';
        } else if (Notification.permission === 'granted') {
            return 'text-success';
        }
        return 'text-warning';
    }

    requestBrowserNotificationPermission(): void {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(() => {
                // Force re-evaluation of computed properties
                setTimeout(() => {}, 0);
            });
        }
    }

    private getVariMessage(key: string): string {
        return this.vari && this.vari[0] && this.vari[0][key] ? this.vari[0][key] : key;
    }
}