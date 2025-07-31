import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Client } from '@stomp/stompjs';
import * as SockJS from 'sockjs-client';

export interface NotificationDTO {
    id: string;
    type: 'LOCK_CONFLICT' | 'REFRESH_REQUIRED' | 'CONCURRENT_EDITING' | 'RECORD_UPDATED' | 'SAVE_CONFLICT' | 'DATA_OVERWRITE_WARNING';
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    title: string;
    message: string;
    targetUserId: string;
    recordId?: string;
    recordType?: string;
    timestamp: string;
    requiresAcknowledgment: boolean;
    status?: 'PENDING' | 'DELIVERED' | 'ACKNOWLEDGED' | 'EXPIRED';
    acknowledgedTimestamp?: string;
    acknowledgedBy?: string;
}

export interface LockEvent {
    recordId: string;
    recordType: string;
    userId: string;
    isLocked: boolean;
    timestamp: string;
}

@Injectable({
    providedIn: 'root'
})
export class RealtimeNotificationService {
    
    private stompClient: Client;
    private connected = false;
    
    private notificationsSubject = new BehaviorSubject<NotificationDTO[]>([]);
    private lockEventsSubject = new Subject<LockEvent>();
    private connectionStatusSubject = new BehaviorSubject<boolean>(false);
    
    public notifications$ = this.notificationsSubject.asObservable();
    public lockEvents$ = this.lockEventsSubject.asObservable();
    public connectionStatus$ = this.connectionStatusSubject.asObservable();
    
    private pendingNotifications: NotificationDTO[] = [];
    private readonly maxNotifications = 50;
    
    constructor(private http: HttpClient) {
        this.initializeWebSocketConnection();
        this.loadPendingNotifications();
    }
    
    private initializeWebSocketConnection(): void {
        const socket = new SockJS('/connect');
        this.stompClient = new Client({
            webSocketFactory: () => socket,
            debug: (str) => console.debug('STOMP: ' + str),
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000
        });
        
        this.stompClient.onConnect = (frame) => {
            console.log('Connected to WebSocket: ' + frame);
            this.connected = true;
            this.connectionStatusSubject.next(true);
            
            // Subscribe to personal notification queue
            this.stompClient.subscribe('/user/queue/notifications', (message) => {
                const notification: NotificationDTO = JSON.parse(message.body);
                this.handleIncomingNotification(notification);
            });
            
            // Subscribe to lock events topic
            this.stompClient.subscribe('/topic/lock-events', (message) => {
                const lockEvent: LockEvent = JSON.parse(message.body);
                this.lockEventsSubject.next(lockEvent);
            });
        };
        
        this.stompClient.onDisconnect = () => {
            console.log('Disconnected from WebSocket');
            this.connected = false;
            this.connectionStatusSubject.next(false);
        };
        
        this.stompClient.onStompError = (frame) => {
            console.error('Broker reported error: ' + frame.headers['message']);
            console.error('Additional details: ' + frame.body);
        };
        
        this.stompClient.activate();
    }
    
    private handleIncomingNotification(notification: NotificationDTO): void {
        // Add to pending notifications
        this.pendingNotifications.unshift(notification);
        
        // Keep only the most recent notifications
        if (this.pendingNotifications.length > this.maxNotifications) {
            this.pendingNotifications = this.pendingNotifications.slice(0, this.maxNotifications);
        }
        
        // Update subject
        this.notificationsSubject.next([...this.pendingNotifications]);
        
        // Show priority-based alerts
        this.showNotificationAlert(notification);
    }
    
    private showNotificationAlert(notification: NotificationDTO): void {
        // Create and show notification based on priority
        switch (notification.priority) {
            case 'CRITICAL':
            case 'HIGH':
                this.showHighPriorityAlert(notification);
                break;
            case 'MEDIUM':
                this.showMediumPriorityAlert(notification);
                break;
            case 'LOW':
                this.showLowPriorityAlert(notification);
                break;
        }
    }
    
    private showHighPriorityAlert(notification: NotificationDTO): void {
        // Show modal dialog for high priority notifications
        const alertDiv = document.createElement('div');
        alertDiv.className = 'notification-alert notification-high-priority';
        alertDiv.innerHTML = `
            <div class="notification-header">
                <h4>${notification.title}</h4>
                <button type="button" class="notification-close" data-notification-id="${notification.id}">×</button>
            </div>
            <div class="notification-body">
                <p>${notification.message}</p>
                ${notification.requiresAcknowledgment ? 
                    `<button type="button" class="btn btn-primary notification-acknowledge" data-notification-id="${notification.id}">Acknowledge</button>` : 
                    ''}
            </div>
        `;
        
        document.body.appendChild(alertDiv);
        this.bindNotificationEvents(alertDiv);
        
        // Auto-remove after 30 seconds if not acknowledged
        if (!notification.requiresAcknowledgment) {
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.parentNode.removeChild(alertDiv);
                }
            }, 30000);
        }
    }
    
    private showMediumPriorityAlert(notification: NotificationDTO): void {
        // Show toast notification
        const toastDiv = document.createElement('div');
        toastDiv.className = 'notification-toast notification-medium-priority';
        toastDiv.innerHTML = `
            <div class="toast-header">
                <strong>${notification.title}</strong>
                <button type="button" class="notification-close" data-notification-id="${notification.id}">×</button>
            </div>
            <div class="toast-body">
                ${notification.message}
            </div>
        `;
        
        const toastContainer = this.getOrCreateToastContainer();
        toastContainer.appendChild(toastDiv);
        this.bindNotificationEvents(toastDiv);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (toastDiv.parentNode) {
                toastDiv.parentNode.removeChild(toastDiv);
            }
        }, 10000);
    }
    
    private showLowPriorityAlert(notification: NotificationDTO): void {
        // Just update notification counter/badge - no popup
        this.updateNotificationBadge();
    }
    
    private bindNotificationEvents(element: HTMLElement): void {
        // Bind close button
        const closeBtn = element.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                const notificationId = (e.target as HTMLElement).getAttribute('data-notification-id');
                element.parentNode?.removeChild(element);
                if (notificationId) {
                    this.dismissNotification(notificationId);
                }
            });
        }
        
        // Bind acknowledge button
        const ackBtn = element.querySelector('.notification-acknowledge');
        if (ackBtn) {
            ackBtn.addEventListener('click', (e) => {
                const notificationId = (e.target as HTMLElement).getAttribute('data-notification-id');
                element.parentNode?.removeChild(element);
                if (notificationId) {
                    this.acknowledgeNotification(notificationId);
                }
            });
        }
    }
    
    private getOrCreateToastContainer(): HTMLElement {
        let container = document.getElementById('notification-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-toast-container';
            container.className = 'notification-toast-container';
            document.body.appendChild(container);
        }
        return container;
    }
    
    private updateNotificationBadge(): void {
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            const count = this.getPendingNotificationCount();
            badge.textContent = count > 99 ? '99+' : count.toString();
            badge.classList.toggle('hidden', count === 0);
        }
    }
    
    public acknowledgeNotification(notificationId: string): void {
        this.http.post(`/api/notifications/${notificationId}/acknowledge`, {}).subscribe({
            next: () => {
                // Remove from local pending notifications
                this.pendingNotifications = this.pendingNotifications.filter(n => n.id !== notificationId);
                this.notificationsSubject.next([...this.pendingNotifications]);
                this.updateNotificationBadge();
            },
            error: (error) => {
                console.error('Error acknowledging notification:', error);
            }
        });
    }
    
    public dismissNotification(notificationId: string): void {
        // Just remove from UI without acknowledging
        this.pendingNotifications = this.pendingNotifications.filter(n => n.id !== notificationId);
        this.notificationsSubject.next([...this.pendingNotifications]);
        this.updateNotificationBadge();
    }
    
    public loadPendingNotifications(): void {
        this.http.get<NotificationDTO[]>('/api/notifications/pending').subscribe({
            next: (notifications) => {
                this.pendingNotifications = notifications;
                this.notificationsSubject.next([...this.pendingNotifications]);
                this.updateNotificationBadge();
            },
            error: (error) => {
                console.error('Error loading pending notifications:', error);
            }
        });
    }
    
    public getNotificationHistory(limit: number = 50): Observable<NotificationDTO[]> {
        return this.http.get<NotificationDTO[]>(`/api/notifications/history?limit=${limit}`);
    }
    
    public getPendingNotificationCount(): number {
        return this.pendingNotifications.filter(n => n.status === 'PENDING').length;
    }
    
    public reportLockConflict(recordId: string, recordType: string, conflictingUserId: string): void {
        const request = { recordId, recordType, conflictingUserId };
        this.http.post('/api/notifications/lock-conflict', request).subscribe({
            error: (error) => console.error('Error reporting lock conflict:', error)
        });
    }
    
    public notifyRefreshRequired(recordId: string, recordType: string): void {
        const request = { recordId, recordType };
        this.http.post('/api/notifications/refresh-required', request).subscribe({
            error: (error) => console.error('Error sending refresh notification:', error)
        });
    }
    
    public notifyConcurrentEditing(recordId: string, recordType: string, affectedUserIds: string[]): void {
        const request = { recordId, recordType, affectedUserIds };
        this.http.post('/api/notifications/concurrent-editing', request).subscribe({
            error: (error) => console.error('Error sending concurrent editing notification:', error)
        });
    }
    
    public publishLockEvent(recordId: string, recordType: string, locked: boolean): void {
        const request = { recordId, recordType, locked };
        this.http.post('/api/notifications/lock-event', request).subscribe({
            error: (error) => console.error('Error publishing lock event:', error)
        });
    }
    
    public disconnect(): void {
        if (this.stompClient && this.connected) {
            this.stompClient.deactivate();
        }
    }
}