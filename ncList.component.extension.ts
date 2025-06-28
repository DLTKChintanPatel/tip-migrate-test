/**
 * Extension for NcListComponent to integrate SmartSearch functionality
 * This file contains the additional methods and properties needed for SmartSearch integration
 * 
 * Agent 7: Module Integration Agent
 * Integration Date: 2025-06-28
 * 
 * Usage: Add these properties and methods to the existing NcListComponent class
 */

// Additional imports for SmartSearch integration
// Add these to the existing imports in ncList.component.ts
/*
import { SmartSearchResult } from '../../components/smart-search/smart-search.service';
*/

export class NcListSmartSearchExtension {

    // ============================================================================
    // SMARTSEARCH INTEGRATION PROPERTIES
    // ============================================================================
    
    /**
     * Example queries for SmartSearch component
     * These provide users with guidance on how to use natural language search
     */
    smartSearchExamples: string[] = [
        'Show all high priority NCs created last week',
        'Find NCs assigned to me with status NEW', 
        'What NCs are there for part number A12345?',
        'Show open NCs with due date in the next 3 days',
        'Find all NCs with traceability information',
        'Show NCs created today by inspector John Smith',
        'Find closed NCs from last month',
        'Show NCs with supplier ABC Corp that are waiting for closure'
    ];

    // ============================================================================
    // SMARTSEARCH EVENT HANDLERS
    // ============================================================================

    /**
     * Handle successful SmartSearch results
     * Integrates AI-generated query parameters with existing NC list query flow
     * 
     * @param result SmartSearchResult containing query parameters and metadata
     */
    onSmartSearchResult(result: SmartSearchResult): void {
        console.log('Smart search result received:', result);
        
        try {
            // Validate the result structure
            if (!result || !result.params) {
                this.onSmartSearchError('Invalid search result received');
                return;
            }

            // Use the existing queryNc method with AI-generated parameters
            // This ensures compatibility with all existing NC functionality
            const queryParams: QueryParamsType = {
                params: result.params,
                querySource: result.querySource || 'NLS' as QuerySourceType
            };

            // Clear any existing selection before performing new search
            this.domain.setSelectedListRow(null);
            this.emptyHeaderInfo();
            
            // Execute the query using the same flow as the query builder
            this.queryNc(queryParams);
            
            // Show success notification with appropriate messaging
            if (result.fromCache) {
                this.showNotification(
                    this.vari[0].SEARCH_COMPLETED_FROM_CACHE || 'Search completed (from cache)', 
                    'info'
                );
            } else {
                this.showNotification(
                    this.vari[0].SMART_SEARCH_COMPLETED || 'Smart search completed successfully', 
                    'success'
                );
            }
            
            // Track usage analytics (optional)
            this.trackSmartSearchUsage(result);
            
        } catch (error) {
            console.error('Error processing smart search result:', error);
            this.onSmartSearchError(
                this.vari[0].SMART_SEARCH_PROCESSING_ERROR || 'Failed to process search results'
            );
        }
    }

    /**
     * Handle SmartSearch errors
     * Provides user-friendly error messaging and logging
     * 
     * @param error Error message from SmartSearch component
     */
    onSmartSearchError(error: string): void {
        console.error('Smart search error:', error);
        
        // Show user-friendly error message using existing notification system
        this.showNotification(error, 'error');
        
        // Optional: Log error for analytics/debugging
        this.logSmartSearchError(error);
    }

    // ============================================================================
    // NOTIFICATION AND USER FEEDBACK
    // ============================================================================

    /**
     * Show notification to user using TIP's existing notification patterns
     * Integrates with the existing NotificationService
     * 
     * @param message Message to display to user
     * @param type Type of notification (success, error, info, warning)
     */
    private showNotification(
        message: string, 
        type: 'success' | 'error' | 'info' | 'warning' = 'info'
    ): void {
        // Use the existing NotificationService from the base component
        if (this.notificationService) {
            switch (type) {
                case 'success':
                    this.notificationService.showSuccess(message);
                    break;
                case 'error':
                    this.notificationService.showError(message);
                    break;
                case 'warning':
                    this.notificationService.showWarning(message);
                    break;
                case 'info':
                default:
                    this.notificationService.showInfo(message);
                    break;
            }
        } else {
            // Fallback to console logging if notification service is unavailable
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }

    // ============================================================================
    // ANALYTICS AND TRACKING (OPTIONAL)
    // ============================================================================

    /**
     * Track SmartSearch usage for analytics and reporting
     * This helps understand user adoption and effectiveness
     * 
     * @param result SmartSearchResult to track
     */
    private trackSmartSearchUsage(result: SmartSearchResult): void {
        try {
            const analytics = {
                userId: this.userData.loginId,
                moduleType: 'NC',
                queryId: result.queryId,
                fromCache: result.fromCache,
                timestamp: new Date().toISOString(),
                sessionId: this.tipSharedService?.sessionId || 'unknown',
                businessUnit: this.userData.businessUnit
            };
            
            // Send to analytics service if available
            // This would integrate with TIP's existing analytics infrastructure
            console.log('Smart search analytics:', analytics);
            
            // Optional: Send to backend analytics service
            // this.tipSharedService.analyticsService.trackEvent('smart_search_usage', analytics);
            
        } catch (error) {
            console.warn('Failed to track smart search usage:', error);
        }
    }

    /**
     * Log SmartSearch errors for debugging and improvement
     * 
     * @param error Error message to log
     */
    private logSmartSearchError(error: string): void {
        try {
            const errorLog = {
                userId: this.userData.loginId,
                moduleType: 'NC',
                error: error,
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                url: window.location.href
            };
            
            console.warn('Smart search error logged:', errorLog);
            
            // Optional: Send to backend error logging service
            // this.tipSharedService.errorLoggingService.logError('smart_search_error', errorLog);
            
        } catch (logError) {
            console.warn('Failed to log smart search error:', logError);
        }
    }

    // ============================================================================
    // HELPER METHODS
    // ============================================================================

    /**
     * Helper method to empty header information (extends existing functionality)
     * This method likely already exists in the base component
     */
    private emptyHeaderInfo(): void {
        // This would typically clear any header/detail view information
        // The actual implementation would depend on the existing component structure
        
        // Example implementation (adjust based on actual component):
        if (this.domain) {
            this.domain.setSelectedListRow(null);
            // Clear any other relevant state
        }
    }

    // ============================================================================
    // INTEGRATION NOTES
    // ============================================================================
    
    /*
     * INTEGRATION INSTRUCTIONS:
     * 
     * 1. Add the smartSearchExamples property to the NcListComponent class
     * 
     * 2. Add the onSmartSearchResult and onSmartSearchError methods to NcListComponent
     * 
     * 3. Add the private helper methods (showNotification, trackSmartSearchUsage, etc.)
     * 
     * 4. Import SmartSearchResult type if not already imported
     * 
     * 5. Ensure the HTML template includes the tip-smart-search component as shown in ncList.html
     * 
     * 6. Update the components.module.ts to include SmartSearchComponent
     * 
     * EXAMPLE INTEGRATION IN EXISTING CLASS:
     * 
     * export class NcListComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
     *     // ... existing properties ...
     *     
     *     // ADD: SmartSearch properties
     *     smartSearchExamples: string[] = [
     *         'Show all high priority NCs created last week',
     *         // ... other examples
     *     ];
     *     
     *     // ... existing methods ...
     *     
     *     // ADD: SmartSearch event handlers
     *     onSmartSearchResult(result: SmartSearchResult): void {
     *         // Implementation from this extension
     *     }
     *     
     *     onSmartSearchError(error: string): void {
     *         // Implementation from this extension  
     *     }
     *     
     *     // ADD: Private helper methods
     *     private showNotification(message: string, type: string): void {
     *         // Implementation from this extension
     *     }
     *     
     *     // ... rest of helper methods
     * }
     */
}

/**
 * TypeScript interface extensions for better type safety
 * Add these to your type definitions if needed
 */
export interface SmartSearchResult {
    params: any;
    querySource: string;
    fromCache: boolean;
    queryId: string;
    message?: string;
}

export interface SmartSearchAnalytics {
    userId: string;
    moduleType: string;
    queryId: string;
    fromCache: boolean;
    timestamp: string;
    sessionId?: string;
    businessUnit?: string;
}

export interface SmartSearchErrorLog {
    userId: string;
    moduleType: string;
    error: string;
    timestamp: string;
    userAgent: string;
    url: string;
}