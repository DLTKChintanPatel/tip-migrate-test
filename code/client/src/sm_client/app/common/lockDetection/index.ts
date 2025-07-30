'use strict';

// Main module
export { LockDetectionModule, LockDetectionConfig, LOCK_DETECTION_CONFIG } from './lockDetection.module';

// Core services
export { LockDetectionService, LockStateChange, LockConflictNotification } from './lockDetection.service';
export { LockNotificationService, LockConflictDialog, LockConflictOption } from './lockNotification.service';
export { LockFormStateService, FormLockState, FormStateEvent } from './lockFormState.service';
export { AutoRefreshService, AutoRefreshConfig, RefreshRequest, RefreshResult } from './autoRefresh.service';

// Components
export { LockIndicatorComponent } from './components/lockIndicator.component';
export { LockConfirmDialogComponent } from './components/lockConfirmDialog.component';

// Directives
export { LockAwareDirective } from './directives/lockAware.directive';
export { SaveGuardDirective } from './directives/saveGuard.directive';

// Integration utilities
export { NCLockIntegrationMixin, NCLockAware, createLockAwareNCComponent } from './integrations/ncLockIntegration.mixin';

// Utility functions from recordLockUtils (re-exported for convenience)
export { RecordLockInfo, generateRecordLockInfoMessage, createRecordLockSubscriptionTopic } from '../../utils/recordLockUtils';

// Type definitions
export interface LockDetectionSystemConfig {
    websocketUrl?: string;
    reconnectAttempts?: number;
    reconnectDelay?: number;
    heartbeatInterval?: number;
    defaultBusinessUnit?: string;
    enableDebugLogging?: boolean;
    notificationDuration?: number;
    autoRefreshOnConflict?: boolean;
    lockTimeoutMinutes?: number;
    enableVisualIndicators?: boolean;
    enableSaveGuard?: boolean;
    enableAutoRefresh?: boolean;
    refreshIntervalMs?: number;
}

/**
 * Default configuration for the lock detection system
 */
export const DEFAULT_LOCK_DETECTION_CONFIG: LockDetectionSystemConfig = {
    websocketUrl: undefined, // Will be auto-detected
    reconnectAttempts: 5,
    reconnectDelay: 2000,
    heartbeatInterval: 4000,
    defaultBusinessUnit: 'DEFAULT',
    enableDebugLogging: false,
    notificationDuration: 5000,
    autoRefreshOnConflict: true,
    lockTimeoutMinutes: 30,
    enableVisualIndicators: true,
    enableSaveGuard: true,
    enableAutoRefresh: true,
    refreshIntervalMs: 30000
};

/**
 * Utility class for initializing and configuring the lock detection system
 */
export class LockDetectionSystem {
    private static initialized = false;

    /**
     * Initialize the lock detection system with custom configuration
     */
    static initialize(config: Partial<LockDetectionSystemConfig> = {}): void {
        if (this.initialized) {
            console.warn('Lock Detection System already initialized');
            return;
        }

        const finalConfig = { ...DEFAULT_LOCK_DETECTION_CONFIG, ...config };
        
        // Store configuration globally for services to access
        (window as any).TIP_LOCK_DETECTION_CONFIG = finalConfig;
        
        // Set up global styles
        this.injectGlobalStyles();
        
        // Set up global error handling
        this.setupGlobalErrorHandling();
        
        this.initialized = true;
        console.log('Lock Detection System initialized with config:', finalConfig);
    }

    /**
     * Check if the system is initialized
     */
    static isInitialized(): boolean {
        return this.initialized;
    }

    /**
     * Get current configuration
     */
    static getConfig(): LockDetectionSystemConfig {
        return (window as any).TIP_LOCK_DETECTION_CONFIG || DEFAULT_LOCK_DETECTION_CONFIG;
    }

    /**
     * Update configuration at runtime
     */
    static updateConfig(config: Partial<LockDetectionSystemConfig>): void {
        const currentConfig = this.getConfig();
        const newConfig = { ...currentConfig, ...config };
        (window as any).TIP_LOCK_DETECTION_CONFIG = newConfig;
        console.log('Lock Detection System configuration updated:', newConfig);
    }

    /**
     * Inject global styles for lock detection components
     */
    private static injectGlobalStyles(): void {
        if (document.getElementById('tip-lock-detection-styles')) {
            return; // Already injected
        }

        const styleElement = document.createElement('style');
        styleElement.id = 'tip-lock-detection-styles';
        styleElement.innerHTML = `
            /* Basic lock detection styles - full styles should be loaded from lockDetection.css */
            .tip-lock-aware { position: relative; transition: all 0.3s ease; }
            .tip-lock-aware--readonly { opacity: 0.8; background-color: rgba(255, 193, 7, 0.1); }
            .tip-lock-aware--locked-by-other { border-left: 3px solid #dc3545; }
            .tip-lock-aware--locked-by-me { border-left: 3px solid #28a745; }
            .tip-lock-aware--dirty { border-right: 3px solid #ffc107; }
            .tip-save-guard--cannot-save { opacity: 0.65; cursor: not-allowed; }
        `;
        
        document.head.appendChild(styleElement);
    }

    /**
     * Set up global error handling for lock detection
     */
    private static setupGlobalErrorHandling(): void {
        const originalConsoleError = console.error;
        console.error = (...args: any[]) => {
            // Check if error is related to lock detection
            const errorMessage = args.join(' ').toLowerCase();
            if (errorMessage.includes('lock') || errorMessage.includes('stomp') || errorMessage.includes('websocket')) {
                // Add additional context for lock-related errors
                originalConsoleError('[LOCK DETECTION]', ...args);
                
                // Optionally emit custom event for error handling
                window.dispatchEvent(new CustomEvent('tip-lock-detection-error', {
                    detail: { error: args }
                }));
            } else {
                originalConsoleError(...args);
            }
        };
    }

    /**
     * Reset the system (for testing purposes)
     */
    static reset(): void {
        this.initialized = false;
        delete (window as any).TIP_LOCK_DETECTION_CONFIG;
        
        // Remove injected styles
        const styleElement = document.getElementById('tip-lock-detection-styles');
        if (styleElement) {
            styleElement.remove();
        }
    }
}

/**
 * Convenience function to quickly set up lock detection for a component
 */
export function setupLockDetection(
    recordId: string, 
    moduleName: string, 
    businessUnit: string = 'DEFAULT',
    config?: Partial<LockDetectionSystemConfig>
) {
    // Initialize system if not already done
    if (!LockDetectionSystem.isInitialized()) {
        LockDetectionSystem.initialize(config);
    }

    // Return helper object with commonly used functionality
    return {
        recordId,
        moduleName,
        businessUnit,
        
        // Helper method to add lock-aware attribute to elements
        makeLockAware: (element: HTMLElement) => {
            element.setAttribute('tipLockAware', recordId);
            element.setAttribute('lockAwareModule', moduleName);
            element.setAttribute('lockAwareBusinessUnit', businessUnit);
        },
        
        // Helper method to add save guard to elements
        addSaveGuard: (element: HTMLElement, callback?: () => Promise<any>) => {
            element.setAttribute('tipSaveGuard', recordId);
            element.setAttribute('saveGuardModule', moduleName);
            element.setAttribute('saveGuardBusinessUnit', businessUnit);
            
            if (callback) {
                (element as any).saveGuardCallback = callback;
            }
        }
    };
}

// Export the initialization function for easy access
export const initializeLockDetection = LockDetectionSystem.initialize.bind(LockDetectionSystem);