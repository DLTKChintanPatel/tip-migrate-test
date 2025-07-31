/**
 * Integration utilities for the real-time notification system
 * This file provides helper functions to integrate notifications into existing components
 */

import { Injectable } from '@angular/core';
import { RealtimeNotificationService } from '../common/notification/realtime-notification.service';

@Injectable({
    providedIn: 'root'
})
export class NotificationIntegrationService {
    
    constructor(private notificationService: RealtimeNotificationService) {}
    
    /**
     * Call this when a user opens a record for editing
     * This will establish a lock and notify other users
     */
    lockRecord(recordId: string, recordType: string): void {
        this.notificationService.publishLockEvent(recordId, recordType, true);
    }
    
    /**
     * Call this when a user closes/exits a record
     * This will release the lock
     */
    unlockRecord(recordId: string, recordType: string): void {
        this.notificationService.publishLockEvent(recordId, recordType, false);
    }
    
    /**
     * Call this before allowing a user to save a record
     * This checks for conflicts and warns the user if needed
     */
    validateSave(recordId: string, recordType: string, conflictingUserId?: string): boolean {
        if (conflictingUserId) {
            this.notificationService.reportLockConflict(recordId, recordType, conflictingUserId);
            return false;
        }
        return true;
    }
    
    /**
     * Call this when detecting that a record has been modified by another user
     * This will prompt the current user to refresh
     */
    notifyRefreshNeeded(recordId: string, recordType: string): void {
        this.notificationService.notifyRefreshRequired(recordId, recordType);
    }
    
    /**
     * Call this when multiple users are detected editing the same record
     * This will warn all affected users
     */
    warnConcurrentEditing(recordId: string, recordType: string, affectedUserIds: string[]): void {
        this.notificationService.notifyConcurrentEditing(recordId, recordType, affectedUserIds);
    }
}

/**
 * Example integration for NonConformance component
 * Add this code to your existing NonConformance component
 */
export class NonConformanceIntegrationExample {
    
    constructor(private notificationIntegration: NotificationIntegrationService) {}
    
    // Call when user opens an NC for editing
    onOpenNC(ncId: string): void {
        this.notificationIntegration.lockRecord(ncId, 'NC');
    }
    
    // Call when user navigates away or closes the NC
    onCloseNC(ncId: string): void {
        this.notificationIntegration.unlockRecord(ncId, 'NC');
    }
    
    // Call before saving NC data
    onBeforeSaveNC(ncId: string, conflictingUser?: string): boolean {
        return this.notificationIntegration.validateSave(ncId, 'NC', conflictingUser);
    }
    
    // Call when you detect the NC was modified by another user
    onNCModifiedExternally(ncId: string): void {
        this.notificationIntegration.notifyRefreshNeeded(ncId, 'NC');
    }
}

/**
 * Example integration for Corrective Action component
 */
export class CorrectiveActionIntegrationExample {
    
    constructor(private notificationIntegration: NotificationIntegrationService) {}
    
    onOpenCA(caId: string): void {
        this.notificationIntegration.lockRecord(caId, 'CA');
    }
    
    onCloseCA(caId: string): void {
        this.notificationIntegration.unlockRecord(caId, 'CA');
    }
    
    onBeforeSaveCA(caId: string, conflictingUser?: string): boolean {
        return this.notificationIntegration.validateSave(caId, 'CA', conflictingUser);
    }
}

/**
 * Angular Guard to handle record locking automatically
 * Use this guard on routes that edit records
 */
import { CanActivate, CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';

export interface RecordLockingComponent {
    recordId: string;
    recordType: string;
}

@Injectable({
    providedIn: 'root'
})
export class RecordLockGuard implements CanActivate, CanDeactivate<RecordLockingComponent> {
    
    constructor(private notificationIntegration: NotificationIntegrationService) {}
    
    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): boolean | Observable<boolean> | Promise<boolean> {
        // Extract record ID and type from route parameters
        const recordId = route.params['id'];
        const recordType = route.data['recordType'];
        
        if (recordId && recordType) {
            this.notificationIntegration.lockRecord(recordId, recordType);
        }
        
        return true;
    }
    
    canDeactivate(
        component: RecordLockingComponent,
        currentRoute: ActivatedRouteSnapshot,
        currentState: RouterStateSnapshot,
        nextState?: RouterStateSnapshot
    ): boolean | Observable<boolean> | Promise<boolean> {
        // Release lock when leaving the component
        if (component.recordId && component.recordType) {
            this.notificationIntegration.unlockRecord(component.recordId, component.recordType);
        }
        
        return true;
    }
}

/**
 * Directive to automatically handle record locking for form elements
 * Usage: <form recordLock recordId="123" recordType="NC">
 */
import { Directive, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
    selector: '[recordLock]'
})
export class RecordLockDirective implements OnInit, OnDestroy {
    
    @Input() recordId: string;
    @Input() recordType: string;
    
    constructor(private notificationIntegration: NotificationIntegrationService) {}
    
    ngOnInit(): void {
        if (this.recordId && this.recordType) {
            this.notificationIntegration.lockRecord(this.recordId, this.recordType);
        }
    }
    
    ngOnDestroy(): void {
        if (this.recordId && this.recordType) {
            this.notificationIntegration.unlockRecord(this.recordId, this.recordType);
        }
    }
}

/**
 * Service to handle WebSocket lock events and update UI accordingly
 */
@Injectable({
    providedIn: 'root'
})
export class LockEventHandler {
    
    constructor(private notificationService: RealtimeNotificationService) {
        this.subscribeLockEvents();
    }
    
    private subscribeLockEvents(): void {
        this.notificationService.lockEvents$.subscribe(lockEvent => {
            this.handleLockEvent(lockEvent);
        });
    }
    
    private handleLockEvent(lockEvent: any): void {
        const { recordId, recordType, userId, isLocked } = lockEvent;
        
        // Update UI to show lock status
        const lockIndicator = document.querySelector(`[data-record="${recordType}-${recordId}"] .lock-indicator`);
        if (lockIndicator) {
            if (isLocked) {
                lockIndicator.classList.add('locked');
                lockIndicator.setAttribute('title', `Locked by ${userId}`);
            } else {
                lockIndicator.classList.remove('locked');
                lockIndicator.removeAttribute('title');
            }
        }
        
        // Disable/enable form fields based on lock status
        const formElements = document.querySelectorAll(`[data-record="${recordType}-${recordId}"] input, [data-record="${recordType}-${recordId}"] textarea, [data-record="${recordType}-${recordId}"] select`);
        formElements.forEach(element => {
            if (isLocked) {
                (element as HTMLElement).setAttribute('readonly', 'true');
                (element as HTMLElement).style.backgroundColor = '#f8f9fa';
            } else {
                (element as HTMLElement).removeAttribute('readonly');
                (element as HTMLElement).style.backgroundColor = '';
            }
        });
    }
}