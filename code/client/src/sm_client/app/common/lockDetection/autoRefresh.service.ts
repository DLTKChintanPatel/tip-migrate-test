'use strict';
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject, Subscription, timer } from 'rxjs';
import { LockFormStateService, FormStateEvent } from './lockFormState.service';
import { LockNotificationService } from './lockNotification.service';
import { LockDetectionService } from './lockDetection.service';
import $log from 'hlog';

export interface AutoRefreshConfig {
    enabled: boolean;
    intervalMs: number;
    maxRetries: number;
    backoffMultiplier: number;
    refreshOnLockLost: boolean;
    refreshOnConflict: boolean;
    showNotifications: boolean;
}

export interface RefreshRequest {
    recordId: string;
    moduleName: string;
    businessUnit: string;
    reason: 'conflict' | 'lock_lost' | 'manual' | 'scheduled';
    timestamp: Date;
}

export interface RefreshResult {
    success: boolean;
    recordId: string;
    moduleName: string;
    error?: string;
    timestamp: Date;
    dataChanged: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class AutoRefreshService implements OnDestroy {
    private config: AutoRefreshConfig = {
        enabled: true,
        intervalMs: 30000, // 30 seconds
        maxRetries: 3,
        backoffMultiplier: 2,
        refreshOnLockLost: true,
        refreshOnConflict: true,
        showNotifications: false
    };

    private refreshRequestSubject = new Subject<RefreshRequest>();
    private refreshResultSubject = new Subject<RefreshResult>();
    private configSubject = new BehaviorSubject<AutoRefreshConfig>(this.config);

    // Active refresh operations
    private activeRefreshes = new Map<string, boolean>();
    private retryCounters = new Map<string, number>();
    private scheduledRefreshes = new Map<string, any>();

    // Subscriptions
    private formEventSubscription?: Subscription;
    private connectionSubscription?: Subscription;

    constructor(
        private lockFormStateService: LockFormStateService,
        private lockNotificationService: LockNotificationService,
        private lockDetectionService: LockDetectionService
    ) {
        this.initializeEventListeners();
    }

    ngOnDestroy(): void {
        this.cleanup();
    }

    /**
     * Initialize event listeners
     */
    private initializeEventListeners(): void {
        // Listen for form events that might trigger refresh
        this.formEventSubscription = this.lockFormStateService.getFormEvents()
            .subscribe(
                (event: FormStateEvent) => {
                    this.handleFormEvent(event);
                },
                error => {
                    $log.error('Error in auto-refresh form event subscription:', error);
                }
            );

        // Listen for connection status changes
        this.connectionSubscription = this.lockDetectionService.getConnectionStatus()
            .subscribe(
                (connected: boolean) => {
                    this.handleConnectionChange(connected);
                },
                error => {
                    $log.error('Error in auto-refresh connection subscription:', error);
                }
            );

        // Listen for custom refresh events
        window.addEventListener('lock-conflict-refresh', (event: any) => {
            if (event.detail) {
                this.requestRefresh({
                    recordId: event.detail.recordId,
                    moduleName: event.detail.moduleName,
                    businessUnit: event.detail.businessUnit || 'DEFAULT',
                    reason: 'conflict',
                    timestamp: new Date()
                });
            }
        });
    }

    /**
     * Configure auto-refresh settings
     */
    public configure(config: Partial<AutoRefreshConfig>): void {
        this.config = { ...this.config, ...config };
        this.configSubject.next(this.config);
        $log.info('Auto-refresh configuration updated:', this.config);
    }

    /**
     * Get current configuration
     */
    public getConfig(): AutoRefreshConfig {
        return { ...this.config };
    }

    /**
     * Enable auto-refresh
     */
    public enable(): void {
        this.config.enabled = true;
        this.configSubject.next(this.config);
        $log.info('Auto-refresh enabled');
    }

    /**
     * Disable auto-refresh
     */
    public disable(): void {
        this.config.enabled = false;
        this.configSubject.next(this.config);
        
        // Clear all scheduled refreshes
        this.clearAllScheduledRefreshes();
        $log.info('Auto-refresh disabled');
    }

    /**
     * Request manual refresh for a record
     */
    public requestRefresh(request: RefreshRequest): Promise<RefreshResult> {
        return new Promise((resolve, reject) => {
            if (!this.config.enabled) {
                const result: RefreshResult = {
                    success: false,
                    recordId: request.recordId,
                    moduleName: request.moduleName,
                    error: 'Auto-refresh is disabled',
                    timestamp: new Date(),
                    dataChanged: false
                };
                reject(result);
                return;
            }

            const key = this.getRefreshKey(request.recordId, request.moduleName, request.businessUnit);
            
            // Check if refresh is already in progress
            if (this.activeRefreshes.get(key)) {
                const result: RefreshResult = {
                    success: false,
                    recordId: request.recordId,
                    moduleName: request.moduleName,
                    error: 'Refresh already in progress',
                    timestamp: new Date(),
                    dataChanged: false
                };
                reject(result);
                return;
            }

            // Emit refresh request
            this.refreshRequestSubject.next(request);

            // Perform refresh
            this.performRefresh(request)
                .then(result => {
                    this.refreshResultSubject.next(result);
                    resolve(result);
                })
                .catch(error => {
                    const result: RefreshResult = {
                        success: false,
                        recordId: request.recordId,
                        moduleName: request.moduleName,
                        error: error.message || 'Refresh failed',
                        timestamp: new Date(),
                        dataChanged: false
                    };
                    this.refreshResultSubject.next(result);
                    reject(result);
                });
        });
    }

    /**
     * Schedule periodic refresh for a record
     */
    public scheduleRefresh(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): void {
        if (!this.config.enabled) {
            return;
        }

        const key = this.getRefreshKey(recordId, moduleName, businessUnit);
        
        // Clear existing scheduled refresh
        this.clearScheduledRefresh(key);

        // Schedule new refresh
        const intervalSubscription = timer(this.config.intervalMs, this.config.intervalMs)
            .subscribe(() => {
                const request: RefreshRequest = {
                    recordId: recordId,
                    moduleName: moduleName,
                    businessUnit: businessUnit,
                    reason: 'scheduled',
                    timestamp: new Date()
                };

                this.requestRefresh(request).catch(error => {
                    $log.warn('Scheduled refresh failed:', error);
                });
            });

        this.scheduledRefreshes.set(key, intervalSubscription);
        $log.debug(`Scheduled refresh for ${key} every ${this.config.intervalMs}ms`);
    }

    /**
     * Cancel scheduled refresh for a record
     */
    public cancelScheduledRefresh(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): void {
        const key = this.getRefreshKey(recordId, moduleName, businessUnit);
        this.clearScheduledRefresh(key);
    }

    /**
     * Handle form events
     */
    private handleFormEvent(event: FormStateEvent): void {
        if (!this.config.enabled) {
            return;
        }

        const shouldRefresh = 
            (event.type === 'lock_lost' && this.config.refreshOnLockLost) ||
            (event.type === 'readonly_mode' && this.config.refreshOnConflict);

        if (shouldRefresh) {
            const request: RefreshRequest = {
                recordId: event.recordId,
                moduleName: event.moduleName,
                businessUnit: 'DEFAULT', // TODO: Get from event data
                reason: event.type === 'lock_lost' ? 'lock_lost' : 'conflict',
                timestamp: new Date()
            };

            // Delay refresh slightly to allow UI to update
            setTimeout(() => {
                this.requestRefresh(request).catch(error => {
                    $log.warn('Auto-refresh failed after form event:', error);
                });
            }, 1000);
        }
    }

    /**
     * Handle connection changes
     */
    private handleConnectionChange(connected: boolean): void {
        if (connected) {
            // Reconnected - trigger refresh for all active forms
            const formStates = this.lockFormStateService.getFormStates();
            formStates.subscribe(states => {
                states.forEach((formState, key) => {
                    const request: RefreshRequest = {
                        recordId: formState.recordId,
                        moduleName: formState.moduleName,
                        businessUnit: formState.businessUnit,
                        reason: 'conflict',
                        timestamp: new Date()
                    };

                    this.requestRefresh(request).catch(error => {
                        $log.warn('Reconnection refresh failed:', error);
                    });
                });
            });
        }
    }

    /**
     * Perform the actual refresh operation
     */
    private async performRefresh(request: RefreshRequest): Promise<RefreshResult> {
        const key = this.getRefreshKey(request.recordId, request.moduleName, request.businessUnit);
        
        try {
            // Mark as active
            this.activeRefreshes.set(key, true);

            // Show notification if enabled
            if (this.config.showNotifications) {
                this.lockNotificationService.showLockConflictNotification(
                    request.recordId,
                    request.moduleName,
                    'Refreshing record data...',
                    'info'
                );
            }

            // Emit custom event for components to handle
            const refreshEvent = new CustomEvent('tip-auto-refresh', {
                detail: {
                    recordId: request.recordId,
                    moduleName: request.moduleName,
                    businessUnit: request.businessUnit,
                    reason: request.reason
                }
            });
            
            window.dispatchEvent(refreshEvent);

            // Wait for refresh to complete (simulated)
            await this.waitForRefreshCompletion(request);

            // Reset retry counter on success
            this.retryCounters.delete(key);

            const result: RefreshResult = {
                success: true,
                recordId: request.recordId,
                moduleName: request.moduleName,
                timestamp: new Date(),
                dataChanged: true // This would be determined by actual data comparison
            };

            if (this.config.showNotifications) {
                this.lockNotificationService.showLockConflictNotification(
                    request.recordId,
                    request.moduleName,
                    'Record data refreshed successfully',
                    'info'
                );
            }

            return result;

        } catch (error) {
            // Handle retry logic
            const retryCount = this.retryCounters.get(key) || 0;
            
            if (retryCount < this.config.maxRetries) {
                this.retryCounters.set(key, retryCount + 1);
                
                // Calculate backoff delay
                const delay = this.config.intervalMs * Math.pow(this.config.backoffMultiplier, retryCount);
                
                $log.warn(`Refresh failed for ${key}, retrying in ${delay}ms (attempt ${retryCount + 1}/${this.config.maxRetries})`);
                
                // Schedule retry
                setTimeout(() => {
                    this.requestRefresh(request).catch(retryError => {
                        $log.error('Retry refresh failed:', retryError);
                    });
                }, delay);
            }

            throw error;

        } finally {
            // Mark as inactive
            this.activeRefreshes.set(key, false);
        }
    }

    /**
     * Wait for refresh completion (placeholder for actual implementation)
     */
    private async waitForRefreshCompletion(request: RefreshRequest): Promise<void> {
        // This is a placeholder - in real implementation, this would:
        // 1. Make API call to fetch fresh data
        // 2. Compare with current data
        // 3. Update form state if needed
        // 4. Handle any conflicts or errors
        
        return new Promise((resolve, reject) => {
            // Simulate API call delay
            setTimeout(() => {
                // Simulate random success/failure for testing
                if (Math.random() > 0.1) { // 90% success rate
                    resolve();
                } else {
                    reject(new Error('Simulated refresh failure'));
                }
            }, 1000 + Math.random() * 2000); // 1-3 second delay
        });
    }

    /**
     * Get refresh key for tracking
     */
    private getRefreshKey(recordId: string, moduleName: string, businessUnit: string): string {
        return `${moduleName}_${recordId}_${businessUnit}`;
    }

    /**
     * Clear scheduled refresh
     */
    private clearScheduledRefresh(key: string): void {
        const subscription = this.scheduledRefreshes.get(key);
        if (subscription) {
            subscription.unsubscribe();
            this.scheduledRefreshes.delete(key);
            $log.debug(`Cleared scheduled refresh for ${key}`);
        }
    }

    /**
     * Clear all scheduled refreshes
     */
    private clearAllScheduledRefreshes(): void {
        this.scheduledRefreshes.forEach((subscription, key) => {
            subscription.unsubscribe();
        });
        this.scheduledRefreshes.clear();
        $log.debug('Cleared all scheduled refreshes');
    }

    /**
     * Get refresh requests observable
     */
    public getRefreshRequests(): Observable<RefreshRequest> {
        return this.refreshRequestSubject.asObservable();
    }

    /**
     * Get refresh results observable
     */
    public getRefreshResults(): Observable<RefreshResult> {
        return this.refreshResultSubject.asObservable();
    }

    /**
     * Get configuration observable
     */
    public getConfigChanges(): Observable<AutoRefreshConfig> {
        return this.configSubject.asObservable();
    }

    /**
     * Check if refresh is in progress for a record
     */
    public isRefreshInProgress(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): boolean {
        const key = this.getRefreshKey(recordId, moduleName, businessUnit);
        return this.activeRefreshes.get(key) || false;
    }

    /**
     * Get retry count for a record
     */
    public getRetryCount(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): number {
        const key = this.getRefreshKey(recordId, moduleName, businessUnit);
        return this.retryCounters.get(key) || 0;
    }

    /**
     * Reset retry count for a record
     */
    public resetRetryCount(recordId: string, moduleName: string, businessUnit: string = 'DEFAULT'): void {
        const key = this.getRefreshKey(recordId, moduleName, businessUnit);
        this.retryCounters.delete(key);
    }

    /**
     * Clean up resources
     */
    private cleanup(): void {
        // Clean up subscriptions
        if (this.formEventSubscription) {
            this.formEventSubscription.unsubscribe();
        }
        
        if (this.connectionSubscription) {
            this.connectionSubscription.unsubscribe();
        }

        // Clear all scheduled refreshes
        this.clearAllScheduledRefreshes();

        // Clear state
        this.activeRefreshes.clear();
        this.retryCounters.clear();
    }
}