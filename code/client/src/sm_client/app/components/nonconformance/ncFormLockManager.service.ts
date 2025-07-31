import { Injectable } from '@angular/core';
import { Observable, Subject, BehaviorSubject, interval, Subscription } from 'rxjs';
import { firstValueFrom } from '../../utils/observableUtils';
import { RecordLockStatusDTO } from '../../common/dataservice/dto/recordLockStatusDTO.model';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { NonconformanceGetRequestDTO } from '../../common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { createRecordLockSubscriptionTopic, generateRecordLockInfoMessage } from '../../utils/recordLockUtils';
import { isNullOrEmpty } from '../../utils/objectUtils';
import NonconformanceService from './nonconformance.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';

export interface FormLockState {
    isLocked: boolean;
    lockedBy?: string;
    lockedByName?: string;
    lockedInOtherSession?: boolean;
    lockMessage?: string;
    canEdit: boolean;
    ncsn?: number;
    sessionId?: string;
}

export interface FormLockEvent {
    type: 'ACQUIRED' | 'RELEASED' | 'CONFLICT' | 'EXPIRED' | 'REFRESH_REQUIRED';
    lockState: FormLockState;
    message?: string;
}

@Injectable({
    providedIn: 'root'
})
export class NcFormLockManagerService {
    private currentLockState$ = new BehaviorSubject<FormLockState>({
        isLocked: false,
        canEdit: false
    });
    
    private lockEvents$ = new Subject<FormLockEvent>();
    private lockRefreshInterval?: Subscription;
    private websocketSubscription?: any;
    private readonly LOCK_REFRESH_INTERVAL = 30000; // 30 seconds
    
    constructor(
        private nonconformanceService: NonconformanceService,
        private tipSharedService: TipSharedService
    ) {}

    get lockState$(): Observable<FormLockState> {
        return this.currentLockState$.asObservable();
    }

    get lockEvents$(): Observable<FormLockEvent> {
        return this.lockEvents$.asObservable();
    }

    async acquireFormLock(ncsn: number, userData: any, vari: any, forceAcquire: boolean = false): Promise<FormLockState> {
        if (!ncsn || ncsn === 0) {
            return this.updateLockState({
                isLocked: false,
                canEdit: true,
                ncsn: 0
            });
        }

        try {
            const params: NonconformanceGetRequestDTO = {
                businessUnit: userData.businessUnit,
                loginId: userData.loginId,
                ncsn: ncsn
            };

            const lockStatus = await firstValueFrom(this.nonconformanceService.nonconformanceLock(params));
            
            if (lockStatus?.lockStatus) {
                const newLockState = this.processLockResponse(lockStatus.lockStatus, userData, vari, ncsn);
                
                if (newLockState.isLocked && newLockState.canEdit) {
                    this.startLockRefresh(ncsn, userData, vari);
                    this.subscribeToLockNotifications(ncsn, userData.businessUnit);
                    
                    this.lockEvents$.next({
                        type: 'ACQUIRED',
                        lockState: newLockState,
                        message: 'Form lock acquired successfully'
                    });
                }
                
                return this.updateLockState(newLockState);
            }
            
            return this.updateLockState({
                isLocked: false,
                canEdit: false,
                ncsn: ncsn
            });
            
        } catch (error) {
            console.error('Error acquiring form lock:', error);
            this.lockEvents$.next({
                type: 'CONFLICT',
                lockState: this.currentLockState$.value,
                message: 'Failed to acquire form lock'
            });
            
            return this.updateLockState({
                isLocked: false,
                canEdit: false,
                ncsn: ncsn
            });
        }
    }

    async releaseFormLock(userData: any): Promise<void> {
        const currentState = this.currentLockState$.value;
        
        if (currentState.ncsn && currentState.isLocked) {
            try {
                const params = {
                    businessUnit: userData.businessUnit,
                    loginId: userData.loginId,
                    ncsn: currentState.ncsn,
                    moduleCode: 'NC'
                };

                await firstValueFrom(this.nonconformanceService.unlockNc(params, true));
                
                this.stopLockRefresh();
                this.unsubscribeFromLockNotifications();
                
                const releasedState = this.updateLockState({
                    isLocked: false,
                    canEdit: false,
                    ncsn: 0
                });
                
                this.lockEvents$.next({
                    type: 'RELEASED',
                    lockState: releasedState,
                    message: 'Form lock released successfully'
                });
                
            } catch (error) {
                console.error('Error releasing form lock:', error);
            }
        }
    }

    async checkLockStatus(ncsn: number, userData: any, vari: any): Promise<FormLockState> {
        if (!ncsn || ncsn === 0) {
            return this.currentLockState$.value;
        }

        try {
            const params: RecordLockingRequestDTO = {
                businessUnit: userData.businessUnit,
                loginId: userData.loginId,
                lockSN: ncsn,
                moduleCode: 'NC'
            };

            const lockStatus = await firstValueFrom(this.nonconformanceService.recordLockStatus(params));
            
            if (lockStatus) {
                const newLockState = this.processLockResponse(lockStatus, userData, vari, ncsn);
                
                if (this.isLockStateChanged(newLockState)) {
                    this.lockEvents$.next({
                        type: 'REFRESH_REQUIRED',
                        lockState: newLockState,
                        message: 'Lock status has changed'
                    });
                }
                
                return this.updateLockState(newLockState);
            }
            
            return this.currentLockState$.value;
            
        } catch (error) {
            console.error('Error checking lock status:', error);
            return this.currentLockState$.value;
        }
    }

    async handleLockConflict(ncsn: number, userData: any, vari: any): Promise<boolean> {
        return new Promise((resolve) => {
            this.tipSharedService.messageDialogBoxService.show(
                "LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", 
                'YESNO'
            ).then(response => {
                if (response === 'YES') {
                    this.updateRecordLockWithNewSession('NC', ncsn, userData).then(() => {
                        resolve(true);
                    }).catch(() => {
                        resolve(false);
                    });
                } else {
                    resolve(false);
                }
            });
        });
    }

    private async updateRecordLockWithNewSession(moduleCode: string, lockSn: number, userData: any): Promise<void> {
        const params: RecordLockingRequestDTO = {
            businessUnit: userData.businessUnit,
            loginId: userData.loginId,
            lockSN: lockSn,
            moduleCode: moduleCode
        };

        const result = await firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params));
        
        if (result?.message) {
            throw new Error(result.message);
        } else if (result?.recordLock) {
            this.updateLockState({
                isLocked: true,
                canEdit: true,
                ncsn: result.recordLock.lockSn,
                lockedBy: userData.loginId
            });
        }
    }

    private processLockResponse(lockStatus: RecordLockStatusDTO, userData: any, vari: any, ncsn: number): FormLockState {
        const isOwnLock = lockStatus.lockedBy === userData.loginId;
        const isOtherSession = lockStatus.lockedInOtherSession === 'T';
        
        return {
            isLocked: lockStatus.isLocked || false,
            lockedBy: lockStatus.lockedBy,
            lockedByName: lockStatus.lockedByName,
            lockedInOtherSession: isOtherSession,
            lockMessage: generateRecordLockInfoMessage(vari, lockStatus),
            canEdit: isOwnLock && !isOtherSession,
            ncsn: ncsn,
            sessionId: lockStatus.sessionId
        };
    }

    private updateLockState(newState: Partial<FormLockState>): FormLockState {
        const currentState = this.currentLockState$.value;
        const updatedState = { ...currentState, ...newState };
        this.currentLockState$.next(updatedState);
        return updatedState;
    }

    private isLockStateChanged(newState: FormLockState): boolean {
        const currentState = this.currentLockState$.value;
        return (
            currentState.isLocked !== newState.isLocked ||
            currentState.lockedBy !== newState.lockedBy ||
            currentState.canEdit !== newState.canEdit
        );
    }

    private startLockRefresh(ncsn: number, userData: any, vari: any): void {
        this.stopLockRefresh();
        
        this.lockRefreshInterval = interval(this.LOCK_REFRESH_INTERVAL).subscribe(() => {
            this.checkLockStatus(ncsn, userData, vari);
        });
    }

    private stopLockRefresh(): void {
        if (this.lockRefreshInterval) {
            this.lockRefreshInterval.unsubscribe();
            this.lockRefreshInterval = undefined;
        }
    }

    private subscribeToLockNotifications(ncsn: number, businessUnit: string): void {
        const topic = createRecordLockSubscriptionTopic('NC', ncsn, businessUnit);
        
        // WebSocket subscription for real-time lock notifications
        this.websocketSubscription = this.tipSharedService.subscribeToTopic(topic, (message) => {
            this.handleLockNotification(message);
        });
    }

    private unsubscribeFromLockNotifications(): void {
        if (this.websocketSubscription) {
            this.websocketSubscription.unsubscribe();
            this.websocketSubscription = undefined;
        }
    }

    private handleLockNotification(message: any): void {
        if (message.type === 'LOCK_RELEASED') {
            this.lockEvents$.next({
                type: 'RELEASED',
                lockState: this.currentLockState$.value,
                message: 'Lock was released by another session'
            });
        } else if (message.type === 'LOCK_ACQUIRED') {
            this.lockEvents$.next({
                type: 'CONFLICT',
                lockState: this.currentLockState$.value,
                message: 'Lock was acquired by another user'
            });
        }
    }

    public cleanup(): void {
        this.stopLockRefresh();
        this.unsubscribeFromLockNotifications();
        this.currentLockState$.next({
            isLocked: false,
            canEdit: false
        });
    }
}