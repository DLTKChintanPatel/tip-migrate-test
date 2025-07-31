// LINT_TAG E14F6A8B0C2D4E6F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F
import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, interval, Subscription } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { NotificationService } from '../notification/notification.service';

export interface MultiSessionDetectionRequest {
    recordId: number;
    moduleCode: string;
    userId: string;
    sessionId: string;
    businessUnit: string;
    browserTabId: string;
    lastModifiedTime?: Date;
    action?: string;
}

export interface SessionInfo {
    sessionId: string;
    userId: string;
    userName: string;
    browserTabId: string;
    startTime: Date;
    lastActivity: Date;
    isCurrentUser: boolean;
    ipAddress?: string;
    userAgent?: string;
    phase?: string;
    isEditing?: boolean;
}

export interface SessionStatus {
    success: boolean;
    message: string;
    messageType: string;
    hasConflicts: boolean;
    activeSessions: SessionInfo[];
    conflictDetails?: any;
    recommendedAction?: string;
    requiresRefresh: boolean;
    totalSessions: number;
    userSessions: number;
    otherUserSessions: number;
}

export interface SessionConflictNotification {
    eventType: string;
    userId: string;
    sessionId: string;
    browserTabId: string;
    recordId: number;
    moduleCode: string;
    businessUnit: string;
    message: string;
    timestamp: Date;
    conflictDetails?: any;
    severity: string;
    recommendedAction?: string;
    requiresUserAction: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class MultiSessionDetectionService implements OnDestroy {
    
    private baseUrl = '/TipQAWeb';
    private currentSession: MultiSessionDetectionRequest | null = null;
    private sessionId: string;
    private browserTabId: string;
    private heartbeatInterval: Subscription | null = null;
    
    // Observables for real-time updates
    private sessionStatusSubject = new BehaviorSubject<SessionStatus | null>(null);
    public sessionStatus$ = this.sessionStatusSubject.asObservable();
    
    private conflictNotificationSubject = new BehaviorSubject<SessionConflictNotification | null>(null);
    public conflictNotification$ = this.conflictNotificationSubject.asObservable();
    
    private activeSessionsSubject = new BehaviorSubject<SessionInfo[]>([]);
    public activeSessions$ = this.activeSessionsSubject.asObservable();
    
    // Session tracking state
    private isSessionActive = false;
    
    constructor(
        private http: HttpClient,
        private notificationService: NotificationService
    ) {
        this.initializeSession();
        this.setupWebSocketListeners();
    }
    
    private initializeSession(): void {
        // Generate unique session and browser tab IDs
        this.sessionId = this.generateSessionId();
        this.browserTabId = this.generateBrowserTabId();
        
        // Listen for page unload to clean up session
        window.addEventListener('beforeunload', () => {
            this.unregisterCurrentSession();
        });
        
        // Listen for visibility changes to update session activity
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && this.currentSession) {
                this.updateSessionActivity();
            }
        });
    }
    
    private setupWebSocketListeners(): void {
        // Subscribe to session-related WebSocket notifications
        this.notificationService.subscribe('multi-session-*', this);
    }
    
    /**
     * Register a session for a specific record
     */
    public registerSession(recordId: number, moduleCode: string, businessUnit: string, userId: string): Observable<SessionStatus> {
        const request: MultiSessionDetectionRequest = {
            recordId,
            moduleCode,
            userId,
            sessionId: this.sessionId,
            businessUnit,
            browserTabId: this.browserTabId,
            action: 'REGISTER'
        };
        
        return this.http.post<SessionStatus>(`${this.baseUrl}/registerSession`, request)
            .pipe(
                tap(response => {
                    if (response.success) {
                        this.currentSession = request;
                        this.isSessionActive = true;
                        this.startHeartbeat();
                        this.sessionStatusSubject.next(response);
                        
                        // Subscribe to record-specific notifications
                        const topic = this.createSessionTopic(moduleCode, recordId, businessUnit);
                        this.notificationService.subscribe(topic, this);
                    }
                }),
                catchError(this.handleError<SessionStatus>('registerSession'))
            );
    }
    
    /**
     * Update session activity (heartbeat)
     */
    public updateSessionActivity(): Observable<SessionStatus> | null {
        if (!this.currentSession) {
            return null;
        }
        
        const request = { ...this.currentSession, action: 'UPDATE_ACTIVITY' };
        
        return this.http.put<SessionStatus>(`${this.baseUrl}/updateSessionActivity`, request)
            .pipe(
                tap(response => {
                    this.sessionStatusSubject.next(response);
                }),
                catchError(this.handleError<SessionStatus>('updateSessionActivity'))
            );
    }
    
    /**
     * Unregister current session
     */
    public unregisterCurrentSession(): Observable<SessionStatus> | null {
        if (!this.currentSession) {
            return null;
        }
        
        const request = { ...this.currentSession, action: 'UNREGISTER' };
        
        this.stopHeartbeat();
        this.isSessionActive = false;
        
        return this.http.request<SessionStatus>('delete', `${this.baseUrl}/unregisterSession`, { body: request })
            .pipe(
                tap(response => {
                    this.currentSession = null;
                    this.sessionStatusSubject.next(response);
                    
                    // Unsubscribe from notifications
                    if (request.recordId && request.moduleCode && request.businessUnit) {
                        const topic = this.createSessionTopic(request.moduleCode, request.recordId, request.businessUnit);
                        this.notificationService.unsubscribe(topic, this);
                    }
                }),
                catchError(this.handleError<SessionStatus>('unregisterSession'))
            );
    }
    
    /**
     * Check for session conflicts before saving
     */
    public checkSessionConflicts(lastModifiedTime?: Date): Observable<SessionStatus> | null {
        if (!this.currentSession) {
            return null;
        }
        
        const request = { 
            ...this.currentSession, 
            action: 'CHECK_CONFLICT',
            lastModifiedTime 
        };
        
        return this.http.post<SessionStatus>(`${this.baseUrl}/checkSessionConflicts`, request)
            .pipe(
                tap(response => {
                    this.sessionStatusSubject.next(response);
                    
                    if (response.hasConflicts) {
                        this.handleConflictDetected(response);
                    }
                }),
                catchError(this.handleError<SessionStatus>('checkSessionConflicts'))
            );
    }
    
    /**
     * Get active sessions for current record
     */
    public getActiveSessions(): Observable<SessionStatus> | null {
        if (!this.currentSession) {
            return null;
        }
        
        const request = { ...this.currentSession, action: 'GET_ACTIVE' };
        
        return this.http.post<SessionStatus>(`${this.baseUrl}/getActiveSessions`, request)
            .pipe(
                tap(response => {
                    if (response.success && response.activeSessions) {
                        this.activeSessionsSubject.next(response.activeSessions);
                    }
                    this.sessionStatusSubject.next(response);
                }),
                catchError(this.handleError<SessionStatus>('getActiveSessions'))
            );
    }
    
    /**
     * Handle WebSocket notifications
     */
    public onNotificationArrived(data: any, topic: string): void {
        try {
            const notification: SessionConflictNotification = data;
            
            // Don't process notifications from our own session
            if (notification.sessionId === this.sessionId && 
                notification.browserTabId === this.browserTabId) {
                return;
            }
            
            this.conflictNotificationSubject.next(notification);
            
            switch (notification.eventType) {
                case 'SESSION_REGISTERED':
                    this.handleSessionRegistered(notification);
                    break;
                case 'SESSION_UNREGISTERED':
                    this.handleSessionUnregistered(notification);
                    break;
                case 'CONFLICT_DETECTED':
                    this.handleConflictNotification(notification);
                    break;
                case 'SESSION_ACTIVITY':
                    this.handleSessionActivity(notification);
                    break;
            }
            
        } catch (error) {
            console.error('Error processing session notification:', error);
        }
    }
    
    /**
     * Start heartbeat to keep session alive
     */
    private startHeartbeat(): void {
        this.stopHeartbeat();
        
        // Send heartbeat every 5 minutes
        this.heartbeatInterval = interval(5 * 60 * 1000).subscribe(() => {
            if (this.isSessionActive && this.currentSession) {
                this.updateSessionActivity()?.subscribe();
            }
        });
    }
    
    /**
     * Stop heartbeat
     */
    private stopHeartbeat(): void {
        if (this.heartbeatInterval) {
            this.heartbeatInterval.unsubscribe();
            this.heartbeatInterval = null;
        }
    }
    
    /**
     * Handle session registered notification
     */
    private handleSessionRegistered(notification: SessionConflictNotification): void {
        console.log('New session detected:', notification);
        
        // Refresh active sessions
        this.getActiveSessions()?.subscribe();
        
        // Show notification to user
        if (notification.userId !== this.currentSession?.userId) {
            this.showUserNotification(
                'info',
                'Multi-User Alert',
                `${notification.userId} has opened this record in another session.`
            );
        }
    }
    
    /**
     * Handle session unregistered notification
     */
    private handleSessionUnregistered(notification: SessionConflictNotification): void {
        console.log('Session closed:', notification);
        
        // Refresh active sessions
        this.getActiveSessions()?.subscribe();
    }
    
    /**
     * Handle conflict detected notification
     */
    private handleConflictNotification(notification: SessionConflictNotification): void {
        console.log('Conflict detected:', notification);
        
        this.showUserNotification(
            'warning',
            'Save Conflict Detected',
            notification.message + (notification.recommendedAction ? ' ' + notification.recommendedAction : '')
        );
    }
    
    /**
     * Handle session activity notification
     */
    private handleSessionActivity(notification: SessionConflictNotification): void {
        // Refresh active sessions periodically
        this.getActiveSessions()?.subscribe();
    }
    
    /**
     * Handle conflict detected in response
     */
    private handleConflictDetected(response: SessionStatus): void {
        this.showUserNotification(
            'warning',
            'Save Conflict',
            response.message + (response.recommendedAction ? ' ' + response.recommendedAction : '')
        );
    }
    
    /**
     * Show notification to user
     */
    private showUserNotification(type: string, title: string, message: string): void {
        // This would integrate with your existing notification system
        console.log(`${type.toUpperCase()}: ${title} - ${message}`);
        
        // You might want to show a toast, modal, or other UI notification here
        // Example: this.toastr.warning(message, title);
    }
    
    /**
     * Create session topic for WebSocket subscriptions
     */
    private createSessionTopic(moduleCode: string, recordId: number, businessUnit: string): string {
        return `multi-session-${moduleCode}-${recordId}-${businessUnit}`;
    }
    
    /**
     * Generate unique session ID
     */
    private generateSessionId(): string {
        return 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
    
    /**
     * Generate unique browser tab ID
     */
    private generateBrowserTabId(): string {
        return 'tab-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
    
    /**
     * Handle HTTP errors
     */
    private handleError<T>(operation = 'operation') {
        return (error: any): Observable<T> => {
            console.error(`${operation} failed:`, error);
            
            // Create error response
            const errorResponse = {
                success: false,
                message: `${operation} failed: ${error.message || error}`,
                messageType: 'ERROR',
                hasConflicts: false,
                activeSessions: [],
                requiresRefresh: false,
                totalSessions: 0,
                userSessions: 0,
                otherUserSessions: 0
            } as T;
            
            return new Observable(observer => {
                observer.next(errorResponse);
                observer.complete();
            });
        };
    }
    
    /**
     * Get current session info
     */
    public getCurrentSession(): MultiSessionDetectionRequest | null {
        return this.currentSession;
    }
    
    /**
     * Check if session is active
     */
    public isActive(): boolean {
        return this.isSessionActive;
    }
    
    /**
     * Cleanup on service destroy
     */
    ngOnDestroy(): void {
        this.stopHeartbeat();
        this.unregisterCurrentSession()?.subscribe();
        
        // Unsubscribe from all notifications
        this.notificationService.unsubscribeAll(this);
    }
}