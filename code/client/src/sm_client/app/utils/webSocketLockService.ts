// WebSocket Lock Service Client Integration
// Provides real-time lock management with conflict detection and automatic cleanup

import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

declare var SockJS: any;
declare var Stomp: any;

export interface LockRequest {
    recordId: string;
    moduleCode: string;
    businessUnit: string;
}

export interface LockResponse {
    success: boolean;
    action: string;
    recordId: string;
    moduleCode: string;
    businessUnit: string;
    userId?: string;
    sessionId?: string;
    message: string;
}

export interface LockStatusResponse {
    recordId: string;
    moduleCode: string;
    businessUnit: string;
    locked: boolean;
    lockedBy?: string;
    sessionId?: string;
    lockedAt?: number;
}

export interface LockConflictNotification {
    lockKey: string;
    requestingUser: string;
    existingUser: string;
    message: string;
}

export interface RefreshNotification {
    recordId: string;
    moduleCode: string;
    businessUnit: string;
    success: boolean;
    message: string;
    requiresRefresh: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class WebSocketLockService {
    private stompClient: any = null;
    private connected = false;
    private connectionPromise: Promise<void> | null = null;
    
    private lockResponseSubject = new Subject<LockResponse>();
    private lockStatusSubject = new Subject<LockStatusResponse>();
    private conflictNotificationSubject = new Subject<LockConflictNotification>();
    private refreshNotificationSubject = new Subject<RefreshNotification>();
    private connectionStatusSubject = new BehaviorSubject<boolean>(false);
    
    private activeLocks = new Map<string, LockStatusResponse>();
    private pendingRequests = new Map<string, any>();
    
    constructor() {
        this.connect();
        
        // Cleanup locks when the page is unloaded
        window.addEventListener('beforeunload', () => {
            this.releaseAllLocks();
        });
        
        // Handle visibility change to detect when user switches tabs
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.refreshLockStatuses();
            }
        });
    }
    
    private connect(): Promise<void> {
        if (this.connectionPromise) {
            return this.connectionPromise;
        }
        
        this.connectionPromise = new Promise((resolve, reject) => {
            try {
                const socket = new SockJS('/lock-service');
                this.stompClient = Stomp.over(socket);
                
                this.stompClient.connect({}, (frame: any) => {
                    console.log('Connected to WebSocket Lock Service: ' + frame);
                    this.connected = true;
                    this.connectionStatusSubject.next(true);
                    
                    this.setupSubscriptions();
                    resolve();
                    
                }, (error: any) => {
                    console.error('WebSocket connection error: ', error);
                    this.connected = false;
                    this.connectionStatusSubject.next(false);
                    this.connectionPromise = null;
                    reject(error);
                });
                
            } catch (error) {
                console.error('Error creating WebSocket connection: ', error);
                this.connectionPromise = null;
                reject(error);
            }
        });
        
        return this.connectionPromise;
    }
    
    private setupSubscriptions(): void {
        if (!this.stompClient || !this.connected) {
            return;
        }
        
        // Subscribe to lock responses
        this.stompClient.subscribe('/user/queues/lock-response', (message: any) => {
            const response: LockResponse = JSON.parse(message.body);
            this.handleLockResponse(response);
        });
        
        // Subscribe to lock status updates
        this.stompClient.subscribe('/user/queues/lock-status', (message: any) => {
            const status: LockStatusResponse = JSON.parse(message.body);
            this.handleLockStatus(status);
        });
        
        // Subscribe to conflict notifications
        this.stompClient.subscribe('/topics/lock-conflict', (message: any) => {
            const conflict: LockConflictNotification = JSON.parse(message.body);
            this.conflictNotificationSubject.next(conflict);
        });
        
        // Subscribe to refresh notifications
        this.stompClient.subscribe('/user/queues/refresh-notification', (message: any) => {
            const refresh: RefreshNotification = JSON.parse(message.body);
            this.refreshNotificationSubject.next(refresh);
        });
        
        // Subscribe to global lock status updates
        this.stompClient.subscribe('/topics/lock-status', (message: any) => {
            const status = JSON.parse(message.body);
            this.handleGlobalLockStatus(status);
        });
        
        // Subscribe to errors
        this.stompClient.subscribe('/user/queues/error', (message: any) => {
            const error = JSON.parse(message.body);
            console.error('WebSocket Lock Service Error: ', error);
        });
    }
    
    private handleLockResponse(response: LockResponse): void {
        const lockKey = this.generateLockKey(response.recordId, response.moduleCode, response.businessUnit);
        
        if (response.success && response.action === 'ACQUIRE') {
            const status: LockStatusResponse = {
                recordId: response.recordId,
                moduleCode: response.moduleCode,
                businessUnit: response.businessUnit,
                locked: true,
                lockedBy: response.userId,
                sessionId: response.sessionId,
                lockedAt: Date.now()
            };
            this.activeLocks.set(lockKey, status);
        } else if (response.success && response.action === 'RELEASE') {
            this.activeLocks.delete(lockKey);
        }
        
        this.lockResponseSubject.next(response);
    }
    
    private handleLockStatus(status: LockStatusResponse): void {
        const lockKey = this.generateLockKey(status.recordId, status.moduleCode, status.businessUnit);
        
        if (status.locked) {
            this.activeLocks.set(lockKey, status);
        } else {
            this.activeLocks.delete(lockKey);
        }
        
        this.lockStatusSubject.next(status);
    }
    
    private handleGlobalLockStatus(statusMessage: any): void {
        // Handle global lock status updates from other users/sessions
        if (statusMessage.status === 'LOCKED') {
            console.log(`Record ${statusMessage.lockKey} locked by ${statusMessage.userId}`);
        } else if (statusMessage.status === 'UNLOCKED') {
            console.log(`Record ${statusMessage.lockKey} unlocked by ${statusMessage.userId}`);
        } else if (statusMessage.status === 'TIMEOUT') {
            console.warn(`Record ${statusMessage.lockKey} lock timed out for ${statusMessage.userId}`);
        }
    }
    
    public async acquireLock(recordId: string, moduleCode: string, businessUnit: string): Promise<LockResponse> {
        await this.ensureConnected();
        
        const request: LockRequest = { recordId, moduleCode, businessUnit };
        const lockKey = this.generateLockKey(recordId, moduleCode, businessUnit);
        
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.pendingRequests.delete(lockKey);
                reject(new Error('Lock request timeout'));
            }, 10000);
            
            this.pendingRequests.set(lockKey, { resolve, reject, timeout });
            
            const subscription = this.lockResponseSubject.pipe(
                filter(response => 
                    response.recordId === recordId && 
                    response.moduleCode === moduleCode && 
                    response.businessUnit === businessUnit &&
                    response.action === 'ACQUIRE'
                )
            ).subscribe(response => {
                const pending = this.pendingRequests.get(lockKey);
                if (pending) {
                    clearTimeout(pending.timeout);
                    this.pendingRequests.delete(lockKey);
                    subscription.unsubscribe();
                    resolve(response);
                }
            });
            
            this.stompClient.send('/app/lock/acquire', {}, JSON.stringify(request));
        });
    }
    
    public async releaseLock(recordId: string, moduleCode: string, businessUnit: string): Promise<LockResponse> {
        await this.ensureConnected();
        
        const request: LockRequest = { recordId, moduleCode, businessUnit };
        const lockKey = this.generateLockKey(recordId, moduleCode, businessUnit);
        
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.pendingRequests.delete(lockKey);
                reject(new Error('Unlock request timeout'));
            }, 10000);
            
            this.pendingRequests.set(lockKey, { resolve, reject, timeout });
            
            const subscription = this.lockResponseSubject.pipe(
                filter(response => 
                    response.recordId === recordId && 
                    response.moduleCode === moduleCode && 
                    response.businessUnit === businessUnit &&
                    response.action === 'RELEASE'
                )
            ).subscribe(response => {
                const pending = this.pendingRequests.get(lockKey);
                if (pending) {
                    clearTimeout(pending.timeout);
                    this.pendingRequests.delete(lockKey);
                    subscription.unsubscribe();
                    resolve(response);
                }
            });
            
            this.stompClient.send('/app/lock/release', {}, JSON.stringify(request));
        });
    }
    
    public async getLockStatus(recordId: string, moduleCode: string, businessUnit: string): Promise<LockStatusResponse> {
        await this.ensureConnected();
        
        const request: LockRequest = { recordId, moduleCode, businessUnit };
        
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error('Lock status request timeout'));
            }, 5000);
            
            const subscription = this.lockStatusSubject.pipe(
                filter(status => 
                    status.recordId === recordId && 
                    status.moduleCode === moduleCode && 
                    status.businessUnit === businessUnit
                )
            ).subscribe(status => {
                clearTimeout(timeout);
                subscription.unsubscribe();
                resolve(status);
            });
            
            this.stompClient.send('/app/lock/status', {}, JSON.stringify(request));
        });
    }
    
    public requestRefresh(recordId: string, moduleCode: string, businessUnit: string): void {
        if (this.connected) {
            const request = { recordId, moduleCode, businessUnit };
            this.stompClient.send('/app/lock/refresh', {}, JSON.stringify(request));
        }
    }
    
    public getConflictNotifications(): Observable<LockConflictNotification> {
        return this.conflictNotificationSubject.asObservable();
    }
    
    public getRefreshNotifications(): Observable<RefreshNotification> {
        return this.refreshNotificationSubject.asObservable();
    }
    
    public getConnectionStatus(): Observable<boolean> {
        return this.connectionStatusSubject.asObservable();
    }
    
    public isRecordLocked(recordId: string, moduleCode: string, businessUnit: string): boolean {
        const lockKey = this.generateLockKey(recordId, moduleCode, businessUnit);
        return this.activeLocks.has(lockKey);
    }
    
    public getActiveLocks(): LockStatusResponse[] {
        return Array.from(this.activeLocks.values());
    }
    
    private async ensureConnected(): Promise<void> {
        if (!this.connected) {
            await this.connect();
        }
    }
    
    private refreshLockStatuses(): void {
        this.activeLocks.forEach((status, lockKey) => {
            this.getLockStatus(status.recordId, status.moduleCode, status.businessUnit);
        });
    }
    
    private releaseAllLocks(): void {
        if (this.connected) {
            this.activeLocks.forEach((status, lockKey) => {
                this.releaseLock(status.recordId, status.moduleCode, status.businessUnit);
            });
        }
    }
    
    private generateLockKey(recordId: string, moduleCode: string, businessUnit: string): string {
        return `${moduleCode}:${recordId}:${businessUnit}`;
    }
    
    public disconnect(): void {
        if (this.stompClient && this.connected) {
            this.releaseAllLocks();
            this.stompClient.disconnect();
            this.connected = false;
            this.connectionStatusSubject.next(false);
            this.connectionPromise = null;
        }
    }
}