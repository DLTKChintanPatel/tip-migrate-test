import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { RealtimeNotificationService, NotificationDTO } from '../../common/notification/realtime-notification.service';

@Component({
    selector: 'notification-management',
    templateUrl: './notificationManagement.html',
    styleUrls: ['./notificationManagement.css']
})
export class NotificationManagementComponent implements OnInit, OnDestroy {
    
    private destroy$ = new Subject<void>();
    
    pendingNotifications: NotificationDTO[] = [];
    notificationHistory: NotificationDTO[] = [];
    connectionStatus = false;
    
    activeTab: 'pending' | 'history' = 'pending';
    
    // Filters
    selectedPriority: string = 'all';
    selectedType: string = 'all';
    
    priorities = [
        { value: 'all', label: 'All Priorities' },
        { value: 'CRITICAL', label: 'Critical' },
        { value: 'HIGH', label: 'High' },
        { value: 'MEDIUM', label: 'Medium' },
        { value: 'LOW', label: 'Low' }
    ];
    
    types = [
        { value: 'all', label: 'All Types' },
        { value: 'LOCK_CONFLICT', label: 'Lock Conflict' },
        { value: 'REFRESH_REQUIRED', label: 'Refresh Required' },
        { value: 'CONCURRENT_EDITING', label: 'Concurrent Editing' },
        { value: 'RECORD_UPDATED', label: 'Record Updated' },
        { value: 'SAVE_CONFLICT', label: 'Save Conflict' },
        { value: 'DATA_OVERWRITE_WARNING', label: 'Data Overwrite Warning' }
    ];
    
    constructor(
        private notificationService: RealtimeNotificationService
    ) {}
    
    ngOnInit(): void {
        this.subscribeToNotifications();
        this.subscribeToConnectionStatus();
        this.loadData();
    }
    
    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
    
    private subscribeToNotifications(): void {
        this.notificationService.notifications$
            .pipe(takeUntil(this.destroy$))
            .subscribe(notifications => {
                this.pendingNotifications = notifications;
            });
    }
    
    private subscribeToConnectionStatus(): void {
        this.notificationService.connectionStatus$
            .pipe(takeUntil(this.destroy$))
            .subscribe(status => {
                this.connectionStatus = status;
            });
    }
    
    private loadData(): void {
        this.notificationService.loadPendingNotifications();
        this.loadNotificationHistory();
    }
    
    private loadNotificationHistory(): void {
        this.notificationService.getNotificationHistory(100)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (history) => {
                    this.notificationHistory = history;
                },
                error: (error) => {
                    console.error('Error loading notification history:', error);
                }
            });
    }
    
    acknowledgeNotification(notificationId: string): void {
        this.notificationService.acknowledgeNotification(notificationId);
    }
    
    dismissNotification(notificationId: string): void {
        this.notificationService.dismissNotification(notificationId);
    }
    
    acknowledgeAllPending(): void {
        const pendingNotifications = this.getFilteredPendingNotifications();
        pendingNotifications.forEach(notification => {
            if (notification.requiresAcknowledgment) {
                this.acknowledgeNotification(notification.id);
            }
        });
    }
    
    dismissAllPending(): void {
        const pendingNotifications = this.getFilteredPendingNotifications();
        pendingNotifications.forEach(notification => {
            this.dismissNotification(notification.id);
        });
    }
    
    getFilteredPendingNotifications(): NotificationDTO[] {
        return this.pendingNotifications.filter(notification => {
            const priorityMatch = this.selectedPriority === 'all' || notification.priority === this.selectedPriority;
            const typeMatch = this.selectedType === 'all' || notification.type === this.selectedType;
            return priorityMatch && typeMatch;
        });
    }
    
    getFilteredNotificationHistory(): NotificationDTO[] {
        return this.notificationHistory.filter(notification => {
            const priorityMatch = this.selectedPriority === 'all' || notification.priority === this.selectedPriority;
            const typeMatch = this.selectedType === 'all' || notification.type === this.selectedType;
            return priorityMatch && typeMatch;
        });
    }
    
    getPriorityClass(priority: string): string {
        switch (priority) {
            case 'CRITICAL': return 'priority-critical';
            case 'HIGH': return 'priority-high';
            case 'MEDIUM': return 'priority-medium';
            case 'LOW': return 'priority-low';
            default: return '';
        }
    }
    
    getTypeDisplayName(type: string): string {
        const typeObj = this.types.find(t => t.value === type);
        return typeObj ? typeObj.label : type;
    }
    
    getPriorityDisplayName(priority: string): string {
        const priorityObj = this.priorities.find(p => p.value === priority);
        return priorityObj ? priorityObj.label : priority;
    }
    
    formatTimestamp(timestamp: string): string {
        return new Date(timestamp).toLocaleString();
    }
    
    refreshData(): void {
        this.loadData();
    }
    
    setActiveTab(tab: 'pending' | 'history'): void {
        this.activeTab = tab;
        if (tab === 'history') {
            this.loadNotificationHistory();
        }
    }
    
    clearFilters(): void {
        this.selectedPriority = 'all';
        this.selectedType = 'all';
    }
}