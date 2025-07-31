// LINT_TAG G18B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A0B
import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MultiSessionDetectionService, SessionInfo, SessionConflictNotification } from '../../common/sessionTracking/multiSessionDetection.service';
import { EnhancedRecordLockUtils } from '../../utils/enhancedRecordLockUtils';

@Component({
    selector: 'tip-session-conflict-alert',
    templateUrl: './sessionConflictAlert.component.html',
    styleUrls: ['./sessionConflictAlert.component.css']
})
export class SessionConflictAlertComponent implements OnInit, OnDestroy {
    
    @Input() recordId: number = 0;
    @Input() moduleCode: string = '';
    @Input() businessUnit: string = '';
    @Input() showDetailsExpanded: boolean = false;
    
    @Output() refreshRequested = new EventEmitter<void>();
    @Output() saveBlocked = new EventEmitter<{blocked: boolean, reason: string}>();
    
    // Component state
    public activeSessions: SessionInfo[] = [];
    public hasConflicts: boolean = false;
    public hasMultipleSessions: boolean = false;
    public conflictMessage: string = '';
    public sessionCount: number = 0;
    public userSessionCount: number = 0;
    public otherUserSessionCount: number = 0;
    public showDetails: boolean = false;
    public alertType: 'info' | 'warning' | 'error' = 'info';
    public requiresRefresh: boolean = false;
    
    private subscriptions: Subscription[] = [];
    
    constructor(
        private multiSessionService: MultiSessionDetectionService,
        private enhancedRecordLockUtils: EnhancedRecordLockUtils
    ) {}
    
    ngOnInit(): void {
        this.showDetails = this.showDetailsExpanded;
        this.setupSubscriptions();
        this.loadSessionInfo();
    }
    
    ngOnDestroy(): void {
        this.subscriptions.forEach(sub => sub.unsubscribe());
    }
    
    private setupSubscriptions(): void {
        // Subscribe to session status updates
        const statusSub = this.multiSessionService.sessionStatus$.subscribe(status => {
            if (status) {
                this.updateSessionInfo(status);
            }
        });
        this.subscriptions.push(statusSub);
        
        // Subscribe to conflict notifications
        const conflictSub = this.multiSessionService.conflictNotification$.subscribe(notification => {
            if (notification) {
                this.handleConflictNotification(notification);
            }
        });
        this.subscriptions.push(conflictSub);
        
        // Subscribe to active sessions
        const sessionsSub = this.multiSessionService.activeSessions$.subscribe(sessions => {
            this.activeSessions = sessions;
            this.updateDisplayInfo();
        });
        this.subscriptions.push(sessionsSub);
    }
    
    private loadSessionInfo(): void {
        // Get initial session display info
        const displayInfoSub = this.enhancedRecordLockUtils.getSessionDisplayInfo().subscribe(info => {
            this.hasMultipleSessions = info.isMultiSession;
            this.sessionCount = info.sessionCount;
            this.userSessionCount = info.userSessionCount;
            this.otherUserSessionCount = info.otherUserSessionCount;
            
            if (info.conflictWarning) {
                this.conflictMessage = info.conflictWarning;
                this.hasConflicts = info.otherUserSessionCount > 0;
            }
            
            this.updateAlertType();
        });
        this.subscriptions.push(displayInfoSub);
    }
    
    private updateSessionInfo(status: any): void {
        this.hasConflicts = status.hasConflicts || false;
        this.hasMultipleSessions = status.totalSessions > 1;
        this.sessionCount = status.totalSessions || 0;
        this.userSessionCount = status.userSessions || 0;
        this.otherUserSessionCount = status.otherUserSessions || 0;
        this.requiresRefresh = status.requiresRefresh || false;
        
        if (status.message) {
            this.conflictMessage = status.message;
        }
        
        this.updateAlertType();
        this.notifySaveStatus();
    }
    
    private handleConflictNotification(notification: SessionConflictNotification): void {
        // Only process notifications for the current record
        if (notification.recordId !== this.recordId || 
            notification.moduleCode !== this.moduleCode ||
            notification.businessUnit !== this.businessUnit) {
            return;
        }
        
        switch (notification.eventType) {
            case 'SESSION_REGISTERED':
                this.conflictMessage = `${notification.userId} has opened this record`;
                this.loadSessionInfo();
                break;
                
            case 'SESSION_UNREGISTERED':
                this.conflictMessage = `${notification.userId} has closed this record`;
                this.loadSessionInfo();
                break;
                
            case 'CONFLICT_DETECTED':
                this.conflictMessage = notification.message;
                this.hasConflicts = true;
                this.requiresRefresh = notification.requiresUserAction;
                this.updateAlertType();
                this.notifySaveStatus();
                break;
        }
    }
    
    private updateDisplayInfo(): void {
        this.sessionCount = this.activeSessions.length;
        this.userSessionCount = this.activeSessions.filter(s => s.isCurrentUser).length;
        this.otherUserSessionCount = this.activeSessions.filter(s => !s.isCurrentUser).length;
        this.hasMultipleSessions = this.sessionCount > 1;
        this.hasConflicts = this.otherUserSessionCount > 0;
        
        this.updateAlertType();
    }
    
    private updateAlertType(): void {
        if (this.hasConflicts || this.requiresRefresh) {
            this.alertType = 'error';
        } else if (this.hasMultipleSessions) {
            this.alertType = 'warning';
        } else {
            this.alertType = 'info';
        }
    }
    
    private notifySaveStatus(): void {
        const blocked = this.hasConflicts || this.requiresRefresh;
        const reason = blocked ? this.conflictMessage : '';
        
        this.saveBlocked.emit({ blocked, reason });
    }
    
    public toggleDetails(): void {
        this.showDetails = !this.showDetails;
    }
    
    public onRefreshClick(): void {
        this.refreshRequested.emit();
    }
    
    public getAlertIcon(): string {
        switch (this.alertType) {
            case 'error': return 'fa-exclamation-triangle';
            case 'warning': return 'fa-info-circle';
            default: return 'fa-users';
        }
    }
    
    public getAlertClass(): string {
        return `alert-${this.alertType}`;
    }
    
    public formatSessionTime(time: Date): string {
        if (!time) return '';
        
        const date = new Date(time);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
        
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
        
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    }
    
    public isSessionActive(session: SessionInfo): boolean {
        if (!session.lastActivity) return false;
        
        const lastActivity = new Date(session.lastActivity);
        const now = new Date();
        const diffMs = now.getTime() - lastActivity.getTime();
        
        // Consider session active if last activity was within 10 minutes
        return diffMs < 10 * 60 * 1000;
    }
    
    public shouldShowAlert(): boolean {
        return this.hasMultipleSessions || this.hasConflicts || this.conflictMessage.length > 0;
    }
}