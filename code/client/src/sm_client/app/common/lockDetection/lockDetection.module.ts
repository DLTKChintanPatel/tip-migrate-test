'use strict';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Services
import { LockDetectionService } from './lockDetection.service';
import { LockNotificationService } from './lockNotification.service';
import { LockFormStateService } from './lockFormState.service';
import { AutoRefreshService } from './autoRefresh.service';

// Components
import { LockIndicatorComponent } from './components/lockIndicator.component';
import { LockConfirmDialogComponent } from './components/lockConfirmDialog.component';

// Directives
import { LockAwareDirective } from './directives/lockAware.directive';
import { SaveGuardDirective } from './directives/saveGuard.directive';

@NgModule({
    imports: [
        CommonModule,
        FormsModule
    ],
    declarations: [
        // Components
        LockIndicatorComponent,
        LockConfirmDialogComponent,
        
        // Directives
        LockAwareDirective,
        SaveGuardDirective
    ],
    providers: [
        // Services
        LockDetectionService,
        LockNotificationService,
        LockFormStateService,
        AutoRefreshService
    ],
    exports: [
        // Components
        LockIndicatorComponent,
        LockConfirmDialogComponent,
        
        // Directives
        LockAwareDirective,
        SaveGuardDirective
    ]
})
export class LockDetectionModule {
    
    /**
     * Initialize the lock detection system when the module is loaded
     */
    constructor(
        private lockDetectionService: LockDetectionService,
        private lockNotificationService: LockNotificationService,
        private lockFormStateService: LockFormStateService,
        private autoRefreshService: AutoRefreshService
    ) {
        // Services are automatically instantiated and initialized
        console.log('Lock Detection Module initialized');
        
        // Set up global error handling for lock services
        this.setupGlobalErrorHandling();
    }

    /**
     * Set up global error handling for lock detection
     */
    private setupGlobalErrorHandling(): void {
        // Handle unhandled promise rejections from lock services
        window.addEventListener('unhandledrejection', (event) => {
            if (event.reason && event.reason.message && 
                event.reason.message.includes('lock')) {
                console.error('Unhandled lock service error:', event.reason);
                // Prevent the default console error
                event.preventDefault();
            }
        });

        // Handle global errors from lock services
        window.addEventListener('error', (event) => {
            if (event.error && event.error.message && 
                event.error.message.includes('lock')) {
                console.error('Lock service error:', event.error);
            }
        });
    }
    
    /**
     * Static method to configure the module with custom settings
     */
    static forRoot(config?: LockDetectionConfig): any {
        return {
            ngModule: LockDetectionModule,
            providers: [
                LockDetectionService,
                LockNotificationService,
                LockFormStateService,
                AutoRefreshService,
                {
                    provide: LOCK_DETECTION_CONFIG,
                    useValue: config || {}
                }
            ]
        };
    }
}

/**
 * Configuration interface for lock detection module
 */
export interface LockDetectionConfig {
    websocketUrl?: string;
    reconnectAttempts?: number;
    reconnectDelay?: number;
    heartbeatInterval?: number;
    defaultBusinessUnit?: string;
    enableDebugLogging?: boolean;
    notificationDuration?: number;
    autoRefreshOnConflict?: boolean;
    lockTimeoutMinutes?: number;
}

/**
 * Injection token for lock detection configuration
 */
export const LOCK_DETECTION_CONFIG = 'LOCK_DETECTION_CONFIG';