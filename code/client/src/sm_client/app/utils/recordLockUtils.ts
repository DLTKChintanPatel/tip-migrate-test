import { dateToFrmtDateDetailed, frmtDateToDate } from "./dateUtils";
import { isNullOrEmpty } from "./objectUtils";
import { WebSocketLockService, LockConflictNotification, RefreshNotification } from "./webSocketLockService";
import { Injectable } from '@angular/core';

export type RecordLockInfo = { recordLockMessage?: string; lockedBy?: string; lockedByName?: string; dateLocked?: string|Date; }

function getVariMessage(vari, key) {
    return vari[0][key] ? vari[0][key]: key;
}

export function generateRecordLockInfoMessage<T extends RecordLockInfo>(vari: any, recordLockInfoObj: T): string {
    let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? getVariMessage(vari, recordLockInfoObj.recordLockMessage) : vari[0].RECORD_LOCK_INFO_MESSAGE;
    message = message.replace('%1%', recordLockInfoObj.lockedBy);
    message = message.replace('%2%', recordLockInfoObj.lockedByName);
    message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

    return message;
}

export function createRecordLockSubscriptionTopic(moduleName: string, uniqueIdentifier: number, busienssUnit: string): string {
    return moduleName + uniqueIdentifier + busienssUnit;
}

@Injectable({
    providedIn: 'root'
})
export class EnhancedRecordLockManager {
    private conflictDialogShown = new Set<string>();
    
    constructor(private webSocketLockService: WebSocketLockService) {
        this.setupConflictHandling();
        this.setupRefreshHandling();
    }
    
    private setupConflictHandling(): void {
        this.webSocketLockService.getConflictNotifications().subscribe(
            (conflict: LockConflictNotification) => {
                this.handleLockConflict(conflict);
            }
        );
    }
    
    private setupRefreshHandling(): void {
        this.webSocketLockService.getRefreshNotifications().subscribe(
            (refresh: RefreshNotification) => {
                this.handleRefreshNotification(refresh);
            }
        );
    }
    
    private handleLockConflict(conflict: LockConflictNotification): void {
        const conflictKey = conflict.lockKey;
        
        if (this.conflictDialogShown.has(conflictKey)) {
            return;
        }
        
        this.conflictDialogShown.add(conflictKey);
        
        const message = `Another user (${conflict.existingUser}) is currently editing this record. ` +
            `Your changes may conflict with theirs. Would you like to refresh to see the latest version?`;
        
        if (confirm(message)) {
            this.webSocketLockService.requestRefresh(
                this.extractRecordIdFromLockKey(conflictKey),
                this.extractModuleCodeFromLockKey(conflictKey),
                this.extractBusinessUnitFromLockKey(conflictKey)
            );
        }
        
        setTimeout(() => {
            this.conflictDialogShown.delete(conflictKey);
        }, 30000);
    }
    
    private handleRefreshNotification(refresh: RefreshNotification): void {
        if (refresh.requiresRefresh) {
            const message = `${refresh.message}\n\nClick OK to refresh the page.`;
            
            if (confirm(message)) {
                window.location.reload();
            }
        }
    }
    
    public async acquireRecordLock(recordId: string, moduleCode: string, businessUnit: string): Promise<boolean> {
        try {
            const response = await this.webSocketLockService.acquireLock(recordId, moduleCode, businessUnit);
            
            if (!response.success) {
                if (response.message.includes('locked by another user')) {
                    this.showRecordLockedMessage(response.message);
                    return false;
                }
            }
            
            return response.success;
            
        } catch (error) {
            console.error('Error acquiring record lock:', error);
            return false;
        }
    }
    
    public async releaseRecordLock(recordId: string, moduleCode: string, businessUnit: string): Promise<boolean> {
        try {
            const response = await this.webSocketLockService.releaseLock(recordId, moduleCode, businessUnit);
            return response.success;
            
        } catch (error) {
            console.error('Error releasing record lock:', error);
            return false;
        }
    }
    
    public async checkRecordLockStatus(recordId: string, moduleCode: string, businessUnit: string): Promise<boolean> {
        try {
            const status = await this.webSocketLockService.getLockStatus(recordId, moduleCode, businessUnit);
            
            if (status.locked && status.lockedBy) {
                const lockInfo: RecordLockInfo = {
                    recordLockMessage: 'RECORD_LOCK_INFO_MESSAGE',
                    lockedBy: status.lockedBy,
                    lockedByName: status.lockedBy,
                    dateLocked: new Date(status.lockedAt || Date.now())
                };
                
                return true;
            }
            
            return false;
            
        } catch (error) {
            console.error('Error checking record lock status:', error);
            return false;
        }
    }
    
    public isRecordCurrentlyLocked(recordId: string, moduleCode: string, businessUnit: string): boolean {
        return this.webSocketLockService.isRecordLocked(recordId, moduleCode, businessUnit);
    }
    
    public getActiveLocks(): any[] {
        return this.webSocketLockService.getActiveLocks();
    }
    
    private showRecordLockedMessage(message: string): void {
        alert(message);
    }
    
    private extractRecordIdFromLockKey(lockKey: string): string {
        const parts = lockKey.split(':');
        return parts.length > 1 ? parts[1] : '';
    }
    
    private extractModuleCodeFromLockKey(lockKey: string): string {
        const parts = lockKey.split(':');
        return parts.length > 0 ? parts[0] : '';
    }
    
    private extractBusinessUnitFromLockKey(lockKey: string): string {
        const parts = lockKey.split(':');
        return parts.length > 2 ? parts[2] : '';
    }
}

export function createEnhancedRecordLockManager(webSocketLockService: WebSocketLockService): EnhancedRecordLockManager {
    return new EnhancedRecordLockManager(webSocketLockService);
}