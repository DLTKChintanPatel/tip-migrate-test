// Additional methods to be added to the existing NcListComponent for SmartSearch integration
// These methods should be added to the existing ncList.component.ts file

/**
 * Handle successful SmartSearch results
 * Integrates AI-generated query parameters with the existing queryNc method
 */
onSmartSearchResult(result: any): void {
    console.log('Smart search result:', result);
    
    // Validate the result structure
    if (!result || !result.params) {
        console.error('Invalid SmartSearch result structure:', result);
        this.onSmartSearchError('Invalid search result format');
        return;
    }
    
    try {
        // Use the existing queryNc method with the AI-generated parameters
        // The result.params should already be in QueryRequestDTO format from the backend
        const queryParams = {
            params: result.params,
            querySource: result.querySource || 'NLS' // Natural Language Search source
        };
        
        // Call the existing queryNc method
        this.queryNc(queryParams);
        
        // Optionally show a success message
        if (result.fromCache) {
            this.showNotification('Search results loaded from cache', 'info');
        } else {
            this.showNotification('Smart search completed successfully', 'success');
        }
        
        // Log query ID for debugging/auditing
        if (result.queryId) {
            console.log('SmartSearch Query ID:', result.queryId);
        }
        
    } catch (error) {
        console.error('Error processing SmartSearch result:', error);
        this.onSmartSearchError('Failed to process search results');
    }
}

/**
 * Handle SmartSearch errors
 * Shows user-friendly error messages and logs for debugging
 */
onSmartSearchError(error: string): void {
    console.error('Smart search error:', error);
    
    // Show user-friendly error message
    this.showNotification(error, 'error');
    
    // Could also add analytics/monitoring here if needed
    // Example: this.analyticsService.trackSmartSearchError(error);
}

/**
 * Show notification messages to user
 * Integrates with the existing notification system
 */
private showNotification(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info'): void {
    // Integrate with the existing notification system
    // This uses the NotificationService that's already injected into the component
    
    switch (type) {
        case 'success':
            this.notificationService.showSuccessMessage(message);
            break;
        case 'error':
            this.notificationService.showErrorMessage(message);
            break;
        case 'warning':
            this.notificationService.showWarningMessage(message);
            break;
        case 'info':
        default:
            this.notificationService.showInfoMessage(message);
            break;
    }
    
    // Also log to console for debugging
    console.log(`${type.toUpperCase()}: ${message}`);
}

/**
 * Enhanced queryNc method with SmartSearch support
 * This extends the existing queryNc method to handle NLS query source
 */
queryNcWithSmartSearchSupport($event: any): void {
    // Handle different input formats
    let queryParams: any;
    
    if ($event.params && $event.querySource) {
        // Standard QueryParamsType format
        queryParams = $event;
    } else if ($event.queryType) {
        // Direct QueryRequestDTO format (from SmartSearch)
        queryParams = {
            params: $event,
            querySource: 'NLS'
        };
    } else {
        // Legacy format support
        queryParams = {
            params: $event,
            querySource: 'QB'
        };
    }
    
    // Log SmartSearch queries for debugging
    if (queryParams.querySource === 'NLS') {
        console.log('Executing SmartSearch query:', queryParams.params);
    }
    
    // Call the original queryNc method
    this.queryNc(queryParams);
}

/**
 * Validate SmartSearch integration setup
 * This method can be called during component initialization to ensure everything is set up correctly
 */
private validateSmartSearchIntegration(): boolean {
    try {
        // Check if required services are available
        if (!this.notificationService) {
            console.error('SmartSearch integration error: NotificationService not available');
            return false;
        }
        
        // Check if queryNc method exists
        if (typeof this.queryNc !== 'function') {
            console.error('SmartSearch integration error: queryNc method not available');
            return false;
        }
        
        // Check if domain is available
        if (!this.domain) {
            console.error('SmartSearch integration error: Domain not available');
            return false;
        }
        
        console.log('SmartSearch integration validation passed');
        return true;
        
    } catch (error) {
        console.error('SmartSearch integration validation failed:', error);
        return false;
    }
}