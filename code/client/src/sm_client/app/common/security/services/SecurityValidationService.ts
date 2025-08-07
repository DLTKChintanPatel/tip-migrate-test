/**
 * SecurityValidationService - Request validation against session hijacking
 * CRITICAL SECURITY SERVICE: Validates all loginId parameters against server session
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { UserContextService, SessionValidationRequest, SessionValidationResponse } from './UserContextService';

export interface SecurityValidationError {
    code: string;
    message: string;
    severity: 'WARNING' | 'CRITICAL';
    action: string;
}

@Injectable({
    providedIn: 'root'
})
export class SecurityValidationService {

    constructor(
        private userContextService: UserContextService,
        private http: HttpClient
    ) {}

    /**
     * Validate request loginId against server session
     * CRITICAL: Must be called before any request with loginId parameter
     */
    validateLoginIdRequest(requestData: any, endpoint: string): Observable<boolean> {
        return new Observable(observer => {
            // Check if request contains loginId parameter
            const requestLoginId = this.extractLoginId(requestData);
            
            if (!requestLoginId) {
                // No loginId in request - validation passes
                observer.next(true);
                observer.complete();
                return;
            }

            // Get current session loginId
            const sessionLoginId = this.userContextService.getSessionLoginId();
            
            if (!sessionLoginId) {
                // No valid session - security violation
                this.handleSecurityViolation('NO_VALID_SESSION', endpoint, requestLoginId);
                observer.error(new Error('No valid user session'));
                return;
            }

            // Validate loginId matches session
            if (requestLoginId !== sessionLoginId) {
                // LoginId mismatch - CRITICAL security violation
                this.handleSecurityViolation('LOGINID_MISMATCH', endpoint, requestLoginId, sessionLoginId);
                observer.error(new Error('Authentication validation failed: LoginId mismatch'));
                return;
            }

            // Validation passed
            observer.next(true);
            observer.complete();
        });
    }

    /**
     * Server-side validation for critical requests
     */
    validateWithServer(request: SessionValidationRequest): Observable<SessionValidationResponse> {
        return this.userContextService.validateUserContext(request)
            .pipe(
                catchError(error => {
                    this.handleSecurityViolation('SERVER_VALIDATION_FAILED', request.endpoint, request.requestLoginId);
                    return throwError(error);
                })
            );
    }

    /**
     * Extract loginId from request data (various formats)
     */
    private extractLoginId(requestData: any): string | null {
        if (!requestData) return null;
        
        // Common loginId field names found in analysis
        const loginIdFields = ['loginId', 'loginID', 'userId', 'userLoginId', 'whoCreated', 'whoModified'];
        
        for (const field of loginIdFields) {
            if (requestData[field]) {
                return requestData[field];
            }
        }
        
        return null;
    }

    /**
     * Handle security violations with proper logging and response
     */
    private handleSecurityViolation(
        violationType: string, 
        endpoint: string, 
        requestLoginId?: string, 
        sessionLoginId?: string
    ): void {
        
        const violation = {
            type: violationType,
            endpoint,
            requestLoginId,
            sessionLoginId,
            timestamp: new Date(),
            severity: 'CRITICAL' as const,
            userAgent: navigator.userAgent,
            remoteIP: 'client-side' // Server will log actual IP
        };

        // Log security violation
        this.userContextService.logSecurityEvent('SECURITY_VIOLATION', violation);
        
        console.error('SECURITY VIOLATION DETECTED:', violation);
        
        // Optionally redirect to security error page
        if (violationType === 'LOGINID_MISMATCH') {
            // Could redirect to re-authentication page
            console.warn('Potential session hijacking attempt detected');
        }
    }

    /**
     * Clean request data by removing loginId parameters
     * Use this to sanitize requests to use server session context instead
     */
    sanitizeRequest(requestData: any): any {
        if (!requestData) return requestData;
        
        const sanitized = { ...requestData };
        
        // Remove client-provided loginId fields
        const loginIdFields = ['loginId', 'loginID', 'userId', 'userLoginId'];
        loginIdFields.forEach(field => {
            if (sanitized[field]) {
                delete sanitized[field];
                console.log(`Security: Removed client-provided ${field} from request`);
            }
        });
        
        return sanitized;
    }

    /**
     * Create secure request with server-controlled user context
     */
    createSecureRequest(requestData: any): any {
        // Sanitize request first
        const sanitized = this.sanitizeRequest(requestData);
        
        // Server will populate loginId from session
        return {
            ...sanitized,
            // Add security marker to indicate this request expects server-side user context
            _securityContext: 'server-controlled'
        };
    }
}

/**
 * HTTP Interceptor to automatically validate requests with loginId parameters
 */
@Injectable()
export class SecurityValidationInterceptor implements HttpInterceptor {

    constructor(private securityValidationService: SecurityValidationService) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        
        // Skip validation for non-API requests
        if (!req.url.includes('/api/')) {
            return next.handle(req);
        }

        // For requests with body, validate loginId parameters
        if (req.body && (req.method === 'POST' || req.method === 'PUT')) {
            
            return this.securityValidationService.validateLoginIdRequest(req.body, req.url)
                .pipe(
                    switchMap(() => {
                        // Create secure request with sanitized data
                        const secureBody = this.securityValidationService.createSecureRequest(req.body);
                        const secureReq = req.clone({ body: secureBody });
                        return next.handle(secureReq);
                    }),
                    catchError((error) => {
                        console.error('Security validation failed for request:', req.url, error);
                        return throwError(error);
                    })
                );
        }

        return next.handle(req);
    }
}