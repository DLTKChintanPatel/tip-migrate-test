'use strict';
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import * as Stomp from 'stompjs';
import * as SockJS from 'sockjs-client';
import $log from 'hlog';
import { isNullOrEmpty } from '../../utils/objectUtils';
import { createRecordLockSubscriptionTopic, RecordLockInfo } from '../../utils/recordLockUtils';

export interface LockStateChange {
    recordId: string;
    moduleName: string;
    businessUnit: string;
    lockInfo: RecordLockInfo;
    isLocked: boolean;
    timestamp: Date;
}

export interface LockConflictNotification {
    recordId: string;
    moduleName: string;
    conflictType: 'lock_acquired' | 'lock_released' | 'data_modified';
    message: string;
    lockInfo: RecordLockInfo;
    timestamp: Date;
}

@Injectable({
    providedIn: 'root'
})
export class LockDetectionService implements OnDestroy {
    private stompClient: any = null;
    private isConnected = false;
    private connectionAttempts = 0;
    private maxReconnectAttempts = 5;
    private reconnectDelay = 2000;
    private reconnectTimer: any = null;

    // Lock state management
    private lockStates = new Map<string, RecordLockInfo>();
    private lockStateSubject = new BehaviorSubject<Map<string, RecordLockInfo>>(new Map());
    private lockConflictSubject = new Subject<LockConflictNotification>();
    private connectionStatusSubject = new BehaviorSubject<boolean>(false);

    // Active subscriptions tracking
    private activeSubscriptions = new Map<string, any>();

    constructor() {
        this.initializeConnection();
    }

    ngOnDestroy(): void {
        this.disconnect();
    }

    /**
     * Initialize WebSocket STOMP connection
     */
    private initializeConnection(): void {
        try {
            const socketUrl = this.getWebSocketUrl();
            const socket = new SockJS(socketUrl);
            
            this.stompClient = Stomp.over(socket);
            
            // Configure debug logging
            this.stompClient.debug = (str: string) => $log.debug('STOMP Debug:', str);
            
            // Configure heartbeat
            this.stompClient.heartbeat.outgoing = 4000;
            this.stompClient.heartbeat.incoming = 4000;

            // Connect with headers
            this.stompClient.connect(
                this.getConnectHeaders(),
                (frame: any) => this.onConnect(frame),
                (error: any) => this.onError(error)
            );
        } catch (error) {
            $log.error('Failed to initialize STOMP connection:', error);
            this.scheduleReconnect();
        }
    }

    /**
     * Get WebSocket URL for connection
     */
    private getWebSocketUrl(): string {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const host = window.location.host;
        return `${protocol}//${host}/tip-websocket`;
    }

    /**
     * Get connection headers
     */
    private getConnectHeaders(): { [key: string]: string } {
        return {
            'X-Requested-With': 'XMLHttpRequest',
            'Content-Type': 'application/json'
        };
    }

    /**
     * Handle successful connection
     */
    private onConnect(frame: any): void {
        $log.info('STOMP connection established:', frame);
        this.isConnected = true;
        this.connectionAttempts = 0;
        this.connectionStatusSubject.next(true);
        
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
    }

    /**
     * Handle STOMP errors and disconnections
     */
    private onError(error: any): void {
        $log.error('STOMP error or disconnection:', error);
        this.isConnected = false;
        this.connectionStatusSubject.next(false);
        this.clearActiveSubscriptions();
        this.scheduleReconnect();
    }

    /**
     * Schedule reconnection attempt
     */
    private scheduleReconnect(): void {
        if (this.connectionAttempts >= this.maxReconnectAttempts) {
            $log.error('Max reconnection attempts reached. Giving up.');
            return;
        }

        if (this.reconnectTimer) {
            return; // Already have a reconnect scheduled
        }

        this.connectionAttempts++;
        const delay = this.reconnectDelay * Math.pow(2, this.connectionAttempts - 1); // Exponential backoff

        $log.info(`Scheduling reconnection attempt ${this.connectionAttempts} in ${delay}ms`);
        
        this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = null;
            if (!this.isConnected) {
                this.initializeConnection();
            }
        }, delay);
    }

    /**
     * Clear all active subscriptions
     */
    private clearActiveSubscriptions(): void {
        this.activeSubscriptions.forEach((subscription, topic) => {
            try {
                subscription.unsubscribe();
            } catch (error) {
                $log.warn(`Failed to unsubscribe from topic ${topic}:`, error);
            }
        });
        this.activeSubscriptions.clear();
    }

    /**
     * Subscribe to lock events for a specific record
     */
    public subscribeLockEvents(moduleName: string, recordId: string, businessUnit: string): Observable<LockStateChange> {
        const topic = createRecordLockSubscriptionTopic(moduleName, parseInt(recordId), businessUnit);
        const topicUrl = `/topic/lock_record/${topic}`;

        return new Observable(observer => {
            if (!this.isConnected || !this.stompClient) {
                $log.warn('STOMP client not connected. Cannot subscribe to lock events.');
                observer.error(new Error('WebSocket connection not available'));
                return;
            }

            try {
                const subscription = this.stompClient.subscribe(topicUrl, (message) => {
                    try {
                        const lockData = JSON.parse(message.body);
                        const lockStateChange: LockStateChange = {
                            recordId: recordId,
                            moduleName: moduleName,
                            businessUnit: businessUnit,
                            lockInfo: lockData.lockInfo,
                            isLocked: lockData.isLocked,
                            timestamp: new Date(lockData.timestamp || Date.now())
                        };

                        // Update local cache
                        this.updateLockCache(topic, lockData.lockInfo);

                        // Emit the change
                        observer.next(lockStateChange);

                        // Check for conflicts
                        this.checkForConflicts(lockStateChange);
                        
                    } catch (parseError) {
                        $log.error('Failed to parse lock event message:', parseError);
                        observer.error(parseError);
                    }
                });

                // Store subscription for cleanup
                this.activeSubscriptions.set(topicUrl, subscription);

                // Return unsubscribe function
                return () => {
                    try {
                        subscription.unsubscribe();
                        this.activeSubscriptions.delete(topicUrl);
                    } catch (error) {
                        $log.warn('Failed to unsubscribe from lock events:', error);
                    }
                };

            } catch (error) {
                $log.error('Failed to subscribe to lock events:', error);
                observer.error(error);
            }
        });
    }

    /**
     * Update lock cache with new lock information
     */
    private updateLockCache(topic: string, lockInfo: RecordLockInfo): void {
        this.lockStates.set(topic, lockInfo);
        this.lockStateSubject.next(new Map(this.lockStates));
    }

    /**
     * Check for lock conflicts and emit notifications
     */
    private checkForConflicts(lockStateChange: LockStateChange): void {
        // Logic to detect conflicts based on current user vs lock owner
        const currentUser = this.getCurrentUser();
        
        if (lockStateChange.isLocked && 
            lockStateChange.lockInfo.lockedBy && 
            lockStateChange.lockInfo.lockedBy !== currentUser) {
            
            const notification: LockConflictNotification = {
                recordId: lockStateChange.recordId,
                moduleName: lockStateChange.moduleName,
                conflictType: 'lock_acquired',
                message: `Record locked by ${lockStateChange.lockInfo.lockedByName || lockStateChange.lockInfo.lockedBy}`,
                lockInfo: lockStateChange.lockInfo,
                timestamp: lockStateChange.timestamp
            };

            this.lockConflictSubject.next(notification);
        }
    }

    /**
     * Get current user (placeholder - should be implemented based on auth system)
     */
    private getCurrentUser(): string {
        // This should be implemented to get the current user from the auth system
        return 'current_user'; // Placeholder
    }

    /**
     * Get connection status observable
     */
    public getConnectionStatus(): Observable<boolean> {
        return this.connectionStatusSubject.asObservable();
    }

    /**
     * Get lock state changes observable
     */
    public getLockStates(): Observable<Map<string, RecordLockInfo>> {
        return this.lockStateSubject.asObservable();
    }

    /**
     * Get lock conflict notifications observable
     */
    public getLockConflicts(): Observable<LockConflictNotification> {
        return this.lockConflictSubject.asObservable();
    }

    /**
     * Get current lock state for a specific record
     */
    public getCurrentLockState(moduleName: string, recordId: string, businessUnit: string): RecordLockInfo | null {
        const topic = createRecordLockSubscriptionTopic(moduleName, parseInt(recordId), businessUnit);
        return this.lockStates.get(topic) || null;
    }

    /**
     * Send lock acquisition request
     */
    public acquireLock(moduleName: string, recordId: string, businessUnit: string): void {
        if (!this.isConnected || !this.stompClient) {
            $log.warn('Cannot acquire lock - STOMP client not connected');
            return;
        }

        const lockRequest = {
            moduleName: moduleName,
            recordId: recordId,
            businessUnit: businessUnit,
            action: 'acquire',
            timestamp: new Date().toISOString()
        };

        try {
            this.stompClient.send('/app/lock_record', {}, JSON.stringify(lockRequest));
        } catch (error) {
            $log.error('Failed to send lock acquisition request:', error);
        }
    }

    /**
     * Send lock release request
     */
    public releaseLock(moduleName: string, recordId: string, businessUnit: string): void {
        if (!this.isConnected || !this.stompClient) {
            $log.warn('Cannot release lock - STOMP client not connected');
            return;
        }

        const lockRequest = {
            moduleName: moduleName,
            recordId: recordId,
            businessUnit: businessUnit,
            action: 'release',
            timestamp: new Date().toISOString()
        };

        try {
            this.stompClient.send('/app/lock_record', {}, JSON.stringify(lockRequest));
        } catch (error) {
            $log.error('Failed to send lock release request:', error);
        }
    }

    /**
     * Check if connected
     */
    public isWebSocketConnected(): boolean {
        return this.isConnected;
    }

    /**
     * Manual disconnect
     */
    public disconnect(): void {
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }

        this.clearActiveSubscriptions();

        if (this.stompClient && this.isConnected) {
            this.stompClient.disconnect();
            this.stompClient = null;
        }

        this.isConnected = false;
        this.connectionStatusSubject.next(false);
        this.lockStates.clear();
        this.lockStateSubject.next(new Map());
    }

    /**
     * Manual reconnect
     */
    public reconnect(): void {
        this.disconnect();
        this.connectionAttempts = 0;
        setTimeout(() => {
            this.initializeConnection();
        }, 1000);
    }
}