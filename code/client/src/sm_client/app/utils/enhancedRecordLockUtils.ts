// LINT_TAG F16A8B0C2D4E6F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { MultiSessionDetectionService, SessionStatus } from '../common/sessionTracking/multiSessionDetection.service';
import { generateRecordLockInfoMessage, createRecordLockSubscriptionTopic, RecordLockInfo } from './recordLockUtils';

export interface EnhancedRecordLockInfo extends RecordLockInfo {
    multiSessionStatus?: SessionStatus;
    hasMultipleSessions?: boolean;
    requiresRefreshBeforeSave?: boolean;
    sessionConflictMessage?: string;
}

export interface SavePreflightCheck {
    canSave: boolean;
    message: string;
    requiresRefresh: boolean;
    conflictDetails?: any;
    recommendedAction?: string;
}

@Injectable({
    providedIn: 'root'
})
export class EnhancedRecordLockUtils {
    
    constructor(
        private multiSessionDetectionService: MultiSessionDetectionService
    ) {}
    
    /**
     * Enhanced record lock check that includes multi-session detection
     */
    public checkRecordLockWithSessionDetection(
        recordId: number,
        moduleCode: string,
        businessUnit: string,
        userId: string,
        vari: any
    ): Observable<EnhancedRecordLockInfo> {
        
        // First register/update session
        return this.multiSessionDetectionService.registerSession(recordId, moduleCode, businessUnit, userId)
            .pipe(
                switchMap(sessionStatus => {
                    // Create enhanced record lock info
                    const enhancedInfo: EnhancedRecordLockInfo = {
                        multiSessionStatus: sessionStatus,
                        hasMultipleSessions: sessionStatus.totalSessions > 1,
                        requiresRefreshBeforeSave: sessionStatus.requiresRefresh
                    };
                    
                    // Add session conflict message if needed
                    if (sessionStatus.hasConflicts) {
                        enhancedInfo.sessionConflictMessage = this.createSessionConflictMessage(sessionStatus, vari);
                    } else if (sessionStatus.totalSessions > 1) {
                        enhancedInfo.sessionConflictMessage = this.createMultiSessionInfoMessage(sessionStatus, vari);
                    }
                    
                    return of(enhancedInfo);
                }),
                catchError(error => {
                    console.error('Error in enhanced record lock check:', error);
                    return of({
                        sessionConflictMessage: 'Unable to check for multi-session conflicts'
                    } as EnhancedRecordLockInfo);
                })
            );
    }
    
    /**
     * Pre-flight check before saving to detect conflicts
     */
    public performSavePreflightCheck(lastModifiedTime?: Date): Observable<SavePreflightCheck> {
        const sessionCheck = this.multiSessionDetectionService.checkSessionConflicts(lastModifiedTime);
        
        if (!sessionCheck) {
            return of({
                canSave: true,
                message: 'No active session - save allowed',
                requiresRefresh: false
            });
        }
        
        return sessionCheck.pipe(
            switchMap(sessionStatus => {
                const result: SavePreflightCheck = {
                    canSave: !sessionStatus.hasConflicts,
                    message: sessionStatus.message,
                    requiresRefresh: sessionStatus.requiresRefresh,
                    conflictDetails: sessionStatus.conflictDetails,
                    recommendedAction: sessionStatus.recommendedAction
                };
                
                if (sessionStatus.hasConflicts) {
                    result.message = 'SAVE BLOCKED: ' + sessionStatus.message;
                }
                
                return of(result);
            }),
            catchError(error => {
                console.error('Error in save preflight check:', error);
                return of({
                    canSave: false,
                    message: 'Unable to verify save safety - please refresh before saving',
                    requiresRefresh: true
                });
            })
        );
    }
    
    /**
     * Enhanced save operation with conflict detection
     */
    public performEnhancedSave<T>(
        saveOperation: () => Observable<T>,
        lastModifiedTime?: Date
    ): Observable<T | { error: string; requiresRefresh: boolean }> {
        
        return this.performSavePreflightCheck(lastModifiedTime)
            .pipe(
                switchMap(preflightCheck => {
                    if (!preflightCheck.canSave) {
                        return of({
                            error: preflightCheck.message,
                            requiresRefresh: preflightCheck.requiresRefresh
                        });
                    }
                    
                    // Perform the actual save operation
                    return saveOperation().pipe(
                        tap(() => {
                            // Update session activity after successful save
                            this.multiSessionDetectionService.updateSessionActivity()?.subscribe();
                        }),
                        catchError(saveError => {
                            console.error('Error during save operation:', saveError);
                            return of({
                                error: 'Save operation failed: ' + (saveError.message || saveError),
                                requiresRefresh: false
                            });
                        })
                    );
                }),
                catchError(error => {
                    console.error('Error in enhanced save:', error);
                    return of({
                        error: 'Unable to perform save - system error',
                        requiresRefresh: true
                    });
                })
            );
    }
    
    /**
     * Get session information for display
     */
    public getSessionDisplayInfo(): Observable<{
        isMultiSession: boolean;
        sessionCount: number;
        userSessionCount: number;
        otherUserSessionCount: number;
        conflictWarning?: string;
    }> {
        const activeSessionsObs = this.multiSessionDetectionService.getActiveSessions();
        
        if (!activeSessionsObs) {
            return of({
                isMultiSession: false,
                sessionCount: 0,
                userSessionCount: 0,
                otherUserSessionCount: 0
            });
        }
        
        return activeSessionsObs.pipe(
            switchMap(sessionStatus => {
                const info = {
                    isMultiSession: sessionStatus.totalSessions > 1,
                    sessionCount: sessionStatus.totalSessions,
                    userSessionCount: sessionStatus.userSessions,
                    otherUserSessionCount: sessionStatus.otherUserSessions
                };
                
                if (sessionStatus.hasConflicts) {
                    (info as any).conflictWarning = 'Other users are editing this record';
                } else if (sessionStatus.userSessions > 1) {
                    (info as any).conflictWarning = 'You have multiple tabs open for this record';
                }
                
                return of(info);
            }),
            catchError(error => {
                console.error('Error getting session display info:', error);
                return of({
                    isMultiSession: false,
                    sessionCount: 0,
                    userSessionCount: 0,
                    otherUserSessionCount: 0
                });
            })
        );
    }
    
    /**
     * Create session conflict message using existing variable system
     */
    private createSessionConflictMessage(sessionStatus: SessionStatus, vari: any): string {
        if (!sessionStatus.hasConflicts) {
            return '';
        }
        
        let message = this.getVariMessage(vari, 'MULTI_SESSION_CONFLICT_MESSAGE') || 
                     'CONFLICT: Other users are currently editing this record.';
        
        if (sessionStatus.otherUserSessions > 0) {
            message = message.replace('%1%', sessionStatus.otherUserSessions.toString());
            message = message.replace('%2%', sessionStatus.otherUserSessions === 1 ? 'user' : 'users');
        }
        
        if (sessionStatus.recommendedAction) {
            message += ' ' + sessionStatus.recommendedAction;
        }
        
        return message;
    }
    
    /**
     * Create multi-session info message
     */
    private createMultiSessionInfoMessage(sessionStatus: SessionStatus, vari: any): string {
        let message = '';
        
        if (sessionStatus.userSessions > 1 && sessionStatus.otherUserSessions === 0) {
            message = this.getVariMessage(vari, 'MULTI_TAB_INFO_MESSAGE') || 
                     'INFO: You have %1% browser tabs open for this record.';
            message = message.replace('%1%', sessionStatus.userSessions.toString());
        } else if (sessionStatus.otherUserSessions > 0) {
            message = this.getVariMessage(vari, 'MULTI_USER_INFO_MESSAGE') || 
                     'INFO: %1% other user(s) are also viewing this record.';
            message = message.replace('%1%', sessionStatus.otherUserSessions.toString());
        }
        
        return message;
    }
    
    /**
     * Get variable message (same as existing recordLockUtils)
     */
    private getVariMessage(vari: any, key: string): string {
        return vari && vari[0] && vari[0][key] ? vari[0][key] : key;
    }
    
    /**
     * Clean up session when leaving record
     */
    public cleanupSession(): Observable<any> {
        const unregister = this.multiSessionDetectionService.unregisterCurrentSession();
        return unregister || of(null);
    }
    
    /**
     * Force refresh check - useful for components that need to verify data freshness
     */
    public shouldForceRefresh(): Observable<boolean> {
        const currentSession = this.multiSessionDetectionService.getCurrentSession();
        if (!currentSession) {
            return of(false);
        }
        
        const conflictCheck = this.multiSessionDetectionService.checkSessionConflicts();
        if (!conflictCheck) {
            return of(false);
        }
        
        return conflictCheck.pipe(
            switchMap(status => of(status.requiresRefresh)),
            catchError(() => of(true)) // If we can't check, err on the side of caution
        );
    }
    
    /**
     * Subscribe to real-time session updates
     */
    public subscribeToSessionUpdates(): Observable<SessionStatus | null> {
        return this.multiSessionDetectionService.sessionStatus$;
    }
    
    /**
     * Subscribe to conflict notifications
     */
    public subscribeToConflictNotifications(): Observable<any> {
        return this.multiSessionDetectionService.conflictNotification$;
    }
}