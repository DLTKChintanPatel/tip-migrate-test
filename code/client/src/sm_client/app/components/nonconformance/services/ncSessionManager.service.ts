import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject, interval } from 'rxjs';
import { takeUntil, filter } from 'rxjs/operators';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import NonconformanceService from '../nonconformance.service';
import { RecordLockStatusDTO } from '../../../common/dataservice/dto/recordLockStatusDTO.model';
import { firstValueFrom } from '../../../utils/observableUtils';

export interface NcSessionInfo {
    ncsn: number;
    sessionId: string;
    lastActivity: number;
    isActive: boolean;
    tabId: string;
    lockStatus?: RecordLockStatusDTO;
}

export interface LockConflictEvent {
    ncsn: number;
    conflictType: 'locked_by_other' | 'locked_by_self_other_session' | 'data_changed' | 'session_expired';
    lockStatus?: RecordLockStatusDTO;
    originalData?: any;
    currentData?: any;
}

@Injectable({
    providedIn: 'root'
})
export class NcSessionManager {
    private sessions: Map<number, NcSessionInfo[]> = new Map();
    private lockConflictSubject = new Subject<LockConflictEvent>();
    private sessionHeartbeatSubject = new BehaviorSubject<boolean>(true);
    private destroy$ = new Subject<void>();
    private currentTabId: string;
    private heartbeatInterval = 30000; // 30 seconds
    
    public lockConflict$ = this.lockConflictSubject.asObservable();

    constructor(
        private tipSharedService: TipSharedService,
        private nonconformanceService: NonconformanceService
    ) {
        this.currentTabId = this.generateTabId();
        this.initializeSessionManager();
        this.startHeartbeat();
        this.setupUnloadHandlers();
    }

    private generateTabId(): string {
        return 'tab_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    private initializeSessionManager(): void {
        // Listen for storage events to detect cross-tab communication
        window.addEventListener('storage', (event) => {
            if (event.key?.startsWith('nc_session_')) {
                this.handleCrossTabEvent(event);
            }
        });

        // Listen for beforeunload to cleanup sessions
        window.addEventListener('beforeunload', () => {
            this.cleanupCurrentTabSessions();
        });
    }

    private startHeartbeat(): void {
        interval(this.heartbeatInterval)
            .pipe(takeUntil(this.destroy$))
            .subscribe(() => {
                this.updateSessionHeartbeat();
                this.checkForStalesSessions();
            });
    }

    private setupUnloadHandlers(): void {
        window.addEventListener('beforeunload', () => {
            this.cleanupCurrentTabSessions();
        });

        // Handle page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.reactivateTabSessions();
            }
        });
    }

    registerSession(ncsn: number): void {
        const sessionInfo: NcSessionInfo = {
            ncsn,
            sessionId: this.tipSharedService.angularDataService.getSessionId(),
            lastActivity: Date.now(),
            isActive: true,
            tabId: this.currentTabId
        };

        if (!this.sessions.has(ncsn)) {
            this.sessions.set(ncsn, []);
        }

        const existingSessions = this.sessions.get(ncsn)!;
        const existingIndex = existingSessions.findIndex(s => s.tabId === this.currentTabId);
        
        if (existingIndex >= 0) {
            existingSessions[existingIndex] = sessionInfo;
        } else {
            existingSessions.push(sessionInfo);
        }

        this.saveSessionToStorage(ncsn, sessionInfo);
        this.checkForConflicts(ncsn);
    }

    unregisterSession(ncsn: number): void {
        const sessions = this.sessions.get(ncsn);
        if (sessions) {
            const filteredSessions = sessions.filter(s => s.tabId !== this.currentTabId);
            if (filteredSessions.length > 0) {
                this.sessions.set(ncsn, filteredSessions);
            } else {
                this.sessions.delete(ncsn);
            }
        }

        this.removeSessionFromStorage(ncsn, this.currentTabId);
    }

    updateSessionActivity(ncsn: number): void {
        const sessions = this.sessions.get(ncsn);
        if (sessions) {
            const session = sessions.find(s => s.tabId === this.currentTabId);
            if (session) {
                session.lastActivity = Date.now();
                this.saveSessionToStorage(ncsn, session);
            }
        }
    }

    async checkLockStatus(ncsn: number): Promise<RecordLockStatusDTO | null> {
        try {
            const params = {
                businessUnit: this.tipSharedService.angularDataService.getUserData().businessUnit,
                loginId: this.tipSharedService.angularDataService.getUserData().loginId,
                lockSN: ncsn,
                moduleCode: "NC"
            };

            return await firstValueFrom(this.nonconformanceService.recordLockStatus(params));
        } catch (error) {
            console.error('Error checking lock status:', error);
            return null;
        }
    }

    async validateBeforeSave(ncsn: number, originalData: any): Promise<boolean> {
        // Check for lock conflicts
        const lockStatus = await this.checkLockStatus(ncsn);
        if (lockStatus?.isLocked && lockStatus.lockedBy !== this.tipSharedService.angularDataService.getUserData().loginId) {
            this.lockConflictSubject.next({
                ncsn,
                conflictType: 'locked_by_other',
                lockStatus
            });
            return false;
        }

        // Check for same user different session conflicts
        if (lockStatus?.isLocked && lockStatus.lockedInOtherSession === 'T') {
            this.lockConflictSubject.next({
                ncsn,
                conflictType: 'locked_by_self_other_session',
                lockStatus
            });
            return false;
        }

        // Check for data changes by comparing timestamps or version
        const dataChanged = await this.checkForDataChanges(ncsn, originalData);
        if (dataChanged) {
            this.lockConflictSubject.next({
                ncsn,
                conflictType: 'data_changed',
                originalData,
                currentData: dataChanged
            });
            return false;
        }

        return true;
    }

    private async checkForDataChanges(ncsn: number, originalData: any): Promise<any | null> {
        try {
            // Get current data from server
            const params = {
                loginId: this.tipSharedService.angularDataService.getUserData().loginId,
                businessUnit: this.tipSharedService.angularDataService.getUserData().businessUnit,
                ncsn: ncsn,
                isNcViewOnly: false
            };

            const currentData = await firstValueFrom(this.nonconformanceService.getNcRecord(params));
            
            // Compare relevant timestamps/versions
            if (currentData?.ncRecord?.dateModified !== originalData?.ncRecord?.dateModified ||
                currentData?.ncRecord?.version !== originalData?.ncRecord?.version) {
                return currentData;
            }

            return null;
        } catch (error) {
            console.error('Error checking for data changes:', error);
            return null;
        }
    }

    private checkForConflicts(ncsn: number): void {
        const sessions = this.sessions.get(ncsn);
        if (!sessions || sessions.length <= 1) return;

        const activeSessions = sessions.filter(s => 
            s.isActive && (Date.now() - s.lastActivity) < (this.heartbeatInterval * 2)
        );

        if (activeSessions.length > 1) {
            const currentSession = activeSessions.find(s => s.tabId === this.currentTabId);
            const otherSessions = activeSessions.filter(s => s.tabId !== this.currentTabId);
            
            if (currentSession && otherSessions.length > 0) {
                // Emit warning about multiple active sessions
                console.warn(`Multiple active sessions detected for NC ${ncsn}:`, activeSessions);
            }
        }
    }

    private updateSessionHeartbeat(): void {
        this.sessions.forEach((sessions, ncsn) => {
            const session = sessions.find(s => s.tabId === this.currentTabId);
            if (session && session.isActive) {
                this.updateSessionActivity(ncsn);
            }
        });
    }

    private checkForStalesSessions(): void {
        const staleThreshold = this.heartbeatInterval * 3; // 90 seconds
        const now = Date.now();

        this.sessions.forEach((sessions, ncsn) => {
            const staleSessions = sessions.filter(s => 
                (now - s.lastActivity) > staleThreshold
            );

            staleSessions.forEach(staleSession => {
                this.removeSessionFromStorage(ncsn, staleSession.tabId);
            });

            if (staleSessions.length > 0) {
                const activeSessions = sessions.filter(s => 
                    (now - s.lastActivity) <= staleThreshold
                );
                this.sessions.set(ncsn, activeSessions);
            }
        });
    }

    private reactivateTabSessions(): void {
        this.sessions.forEach((sessions, ncsn) => {
            const session = sessions.find(s => s.tabId === this.currentTabId);
            if (session) {
                session.isActive = true;
                session.lastActivity = Date.now();
                this.saveSessionToStorage(ncsn, session);
            }
        });
    }

    private cleanupCurrentTabSessions(): void {
        this.sessions.forEach((sessions, ncsn) => {
            this.removeSessionFromStorage(ncsn, this.currentTabId);
        });
        this.sessions.clear();
    }

    private saveSessionToStorage(ncsn: number, session: NcSessionInfo): void {
        const key = `nc_session_${ncsn}_${session.tabId}`;
        localStorage.setItem(key, JSON.stringify(session));
    }

    private removeSessionFromStorage(ncsn: number, tabId: string): void {
        const key = `nc_session_${ncsn}_${tabId}`;
        localStorage.removeItem(key);
    }

    private handleCrossTabEvent(event: StorageEvent): void {
        if (!event.key?.startsWith('nc_session_')) return;

        const matches = event.key.match(/nc_session_(\d+)_(.+)/);
        if (!matches) return;

        const ncsn = parseInt(matches[1]);
        const tabId = matches[2];

        if (event.newValue) {
            // Session added/updated
            const sessionInfo: NcSessionInfo = JSON.parse(event.newValue);
            if (sessionInfo.tabId !== this.currentTabId) {
                // Another tab registered a session
                this.checkForConflicts(ncsn);
            }
        } else {
            // Session removed
            const sessions = this.sessions.get(ncsn);
            if (sessions) {
                const filteredSessions = sessions.filter(s => s.tabId !== tabId);
                this.sessions.set(ncsn, filteredSessions);
            }
        }
    }

    destroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
        this.cleanupCurrentTabSessions();
    }
}