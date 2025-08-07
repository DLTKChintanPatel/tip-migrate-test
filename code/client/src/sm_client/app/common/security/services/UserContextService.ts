/**
 * UserContextService - Server-controlled authentication context
 * CRITICAL SECURITY SERVICE: Prevents session hijacking by ensuring
 * all user context comes from server session, never client request
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { BaseService } from '../../dataservice/services/base.service';

export interface UserContext {
    loginId: string;
    businessUnit: string;
    securityGroups: string[];
    sessionId: string;
    lastValidated: Date;
}

export interface SessionValidationRequest {
    requestLoginId?: string;
    action: string;
    endpoint: string;
}

export interface SessionValidationResponse {
    valid: boolean;
    userContext: UserContext;
    message?: string;
    securityViolation?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class UserContextService extends BaseService {
    
    private currentUserContext$ = new BehaviorSubject<UserContext | null>(null);
    private readonly VALIDATION_ENDPOINT = '/api/security/validate-session';
    private readonly USER_CONTEXT_ENDPOINT = '/api/security/user-context';

    constructor(private http: HttpClient) {
        super();
        this.initializeUserContext();
    }

    /**
     * Get current user context from server session
     * NEVER from client request or local storage
     */
    getCurrentUserContext(): Observable<UserContext | null> {
        return this.currentUserContext$.asObservable();
    }

    /**
     * Validate that request loginId matches server session
     * CRITICAL: All requests with loginId must be validated
     */
    validateUserContext(request: SessionValidationRequest): Observable<SessionValidationResponse> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'X-Security-Validation': 'required'
        });

        return this.http.post<SessionValidationResponse>(
            this.VALIDATION_ENDPOINT,
            request,
            { headers }
        );
    }

    /**
     * Get server-controlled user context
     * Updates local context from server session
     */
    refreshUserContext(): Observable<UserContext> {
        return new Observable(observer => {
            this.http.get<UserContext>(this.USER_CONTEXT_ENDPOINT)
                .subscribe({
                    next: (context) => {
                        this.currentUserContext$.next(context);
                        observer.next(context);
                        observer.complete();
                    },
                    error: (error) => {
                        console.error('Security Error: Failed to refresh user context', error);
                        this.currentUserContext$.next(null);
                        observer.error(error);
                    }
                });
        });
    }

    /**
     * Initialize user context from server session on service startup
     */
    private initializeUserContext(): void {
        this.refreshUserContext().subscribe({
            next: (context) => {
                console.log('Security: User context initialized', { 
                    loginId: context.loginId, 
                    sessionValid: true 
                });
            },
            error: (error) => {
                console.error('Security Error: Failed to initialize user context', error);
            }
        });
    }

    /**
     * Check if current session is valid
     */
    isSessionValid(): boolean {
        const context = this.currentUserContext$.value;
        return context !== null && context.loginId !== null;
    }

    /**
     * Get login ID from server session context only
     * NEVER from request parameters
     */
    getSessionLoginId(): string | null {
        const context = this.currentUserContext$.value;
        return context ? context.loginId : null;
    }

    /**
     * Clear user context (logout)
     */
    clearUserContext(): void {
        this.currentUserContext$.next(null);
    }

    /**
     * Security logging for audit trail
     */
    logSecurityEvent(event: string, details: any): void {
        console.warn(`SECURITY EVENT: ${event}`, details);
        
        // Send to server-side security audit log
        this.http.post('/api/security/audit-log', {
            event,
            details,
            timestamp: new Date(),
            userContext: this.currentUserContext$.value
        }).subscribe({
            error: (error) => console.error('Failed to log security event', error)
        });
    }
}