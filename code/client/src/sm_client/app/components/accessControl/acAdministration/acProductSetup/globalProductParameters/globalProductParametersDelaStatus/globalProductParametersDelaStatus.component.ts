import {Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone} from '@angular/core';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GlobalProductParametersService} from "../globalProductParameters.service";
import {TipSharedService} from "../../../../../../sharedTools/tipSharedService.service";
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GlobalProductParametersAIAgentComponent} from '../globalProductParametersAIAgent/globalProductParametersAIAgent.component';
import {interval, Subscription} from 'rxjs';

@Component({
    selector: 'global-product-parameters-dela-status',
    templateUrl: './globalProductParametersDelaStatus.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersAIAgentComponent
    ]
})
export class GlobalProductParametersDelaStatusComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;
    private _activeSubTab: string = 'setup'; // Default to Setup tab

    // Auto-refresh polling
    private statusPollingSubscription: Subscription | null = null;
    private readonly POLLING_INTERVAL = 10000; // 10 seconds
    private isPolling = false;

    // Getter and setter for activeSubTab to trigger API call when switching to status tab
    get activeSubTab(): string {
        return this._activeSubTab;
    }

    set activeSubTab(value: string) {
        this._activeSubTab = value;
        if (value === 'status') {
            // Load status when switching to status tab
            this.loadBatchStatus();
        } else {
            // Stop polling when switching away from status tab
            this.stopStatusPolling();
        }
    }

    // Status data
    statusData = {
        indexingStatus: 'Not Started', // 'Not Started', 'Indexing', 'Completed', 'Error'
        indexingProgress: {
            current: 0,
            total: 0
        },
        failedDocuments: {
            count: 0,
            hasErrors: false
        },
        lastIndexedDocument: {
            name: '',
            timestamp: ''
        }
    };

    // Error dialog state
    showErrorDialog = false;
    errorDocuments: Array<{documentName: string, timestamp: string, error: string}> = [];
    isLoadingErrorDocuments = false; // Loading state for error documents

    // Button states
    isStartButtonDisabled = false;  // Initially enabled
    isStopButtonDisabled = true;     // Initially disabled

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        private globalProductParametersService: GlobalProductParametersService,
        router: Router,
        private cdr: ChangeDetectorRef,
        private ngZone: NgZone
    ) {
        super("globalProductParametersDelaStatus", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        // Clean up polling subscription when component is destroyed
        this.stopStatusPolling();
    }

    loadBatchStatus(): void {
        console.log('[DEBUG] loadBatchStatus() called');
        this.globalProductParametersService.getBatchJobStatus().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] Batch status response received:', response);

                if (response.status === 'NEVER_RUN') {
                    // Job has never been executed
                    this.statusData.indexingStatus = 'Not Started';
                    this.statusData.indexingProgress.current = 0;
                    this.statusData.indexingProgress.total = 0;
                    this.statusData.failedDocuments.count = 0;
                    this.statusData.failedDocuments.hasErrors = false;
                    this.statusData.lastIndexedDocument.name = '';
                    this.statusData.lastIndexedDocument.timestamp = '';

                    // Update button states for NEVER_RUN
                    this.isStartButtonDisabled = false;
                    this.isStopButtonDisabled = true;

                    // Stop polling if it's running
                    if (this.shouldStopPolling(response.status)) {
                        this.stopStatusPolling();
                    }
                } else {
                    // Map the status from response
                    this.mapStatusFromResponse(response.status);

                    // Map indexing progress from steps
                    if (response.steps && response.steps.length > 0) {
                        const step = response.steps[0];
                        this.statusData.indexingProgress.total = step.readCount || 0;
                        this.statusData.indexingProgress.current = step.fileCount || 0;
                        this.statusData.failedDocuments.count = step.skipCount || 0;
                        this.statusData.failedDocuments.hasErrors = (step.skipCount || 0) > 0;
                    }

                    // For last indexed document, we don't have specific info in the response
                    // We can use endTime if available
                    if (response.endTime) {
                        const endDate = new Date(response.endTime);
                        this.statusData.lastIndexedDocument.timestamp = this.formatTimestamp(endDate);
                    }

                    // Update button states based on job status
                    this.updateButtonStates(response.status);

                    // Stop polling if job is no longer running
                    if (this.shouldStopPolling(response.status)) {
                        console.log(`Job status is ${response.status} - stopping polling`);
                        this.stopStatusPolling();
                    }
                }

                console.log('[DEBUG] Updated statusData:', JSON.stringify(this.statusData, null, 2));
                console.log('[DEBUG] Button states - Start disabled:', this.isStartButtonDisabled, 'Stop disabled:', this.isStopButtonDisabled);

                // Trigger Angular change detection to update the UI
                this.cdr.detectChanges();
                console.log('[DEBUG] Change detection triggered');
            },
            error: (error) => {
                console.error('[ERROR] Error loading batch status:', error);
                // Keep the default values on error
                this.isStartButtonDisabled = false;
                this.isStopButtonDisabled = true;
                this.cdr.detectChanges();
            }
        });
    }

    private mapStatusFromResponse(status: string): void {
        // Map Spring Batch status to our UI status
        switch (status) {
            case 'COMPLETED':
                this.statusData.indexingStatus = 'Completed';
                break;
            case 'STARTED':
            case 'STARTING':
                this.statusData.indexingStatus = 'Indexing';
                break;
            case 'FAILED':
            case 'STOPPED':
            case 'UNKNOWN':
                this.statusData.indexingStatus = 'Error';
                break;
            default:
                this.statusData.indexingStatus = 'Not Started';
        }
    }

    private formatTimestamp(date: Date): string {
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'pm' : 'am';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
        return `${displayHours}:${displayMinutes}${ampm}`;
    }

    getProgressPercentage(): number {
        if (this.statusData.indexingProgress.total === 0) return 0;
        return (this.statusData.indexingProgress.current / this.statusData.indexingProgress.total) * 100;
    }

    getStatusClass(): string {
        switch (this.statusData.indexingStatus) {
            case 'Not Started':
                return 'status-not-started';
            case 'Indexing':
                return 'status-indexing';
            case 'Completed':
                return 'status-completed';
            case 'Error':
                return 'status-error';
            default:
                return '';
        }
    }

    showErrorDetails(): void {
        // Show dialog immediately
        this.showErrorDialog = true;
        this.isLoadingErrorDocuments = true;
        this.errorDocuments = [];

        // Fetch real error details from API
        this.globalProductParametersService.getSkippedDocuments().subscribe({
            next: (response: any) => {
                console.log('Skipped documents loaded:', response);

                // Map API response to dialog structure
                // API fields: fileName, skipDate, errorMessage
                // UI fields:  documentName, timestamp, error
                if (response.documents && Array.isArray(response.documents)) {
                    this.errorDocuments = response.documents.map((doc: any) => ({
                        documentName: doc.fileName || doc.documentTitle || 'Unknown',
                        timestamp: this.formatSkipDate(doc.skipDate),
                        error: doc.errorMessage || 'Unknown error'
                    }));
                } else {
                    this.errorDocuments = [];
                }

                this.isLoadingErrorDocuments = false;

                // Show message if no documents found
                if (this.errorDocuments.length === 0) {
                    console.log('No failed documents found');
                }
            },
            error: (error: any) => {
                console.error('Error loading skipped documents:', error);
                this.isLoadingErrorDocuments = false;

                // Show error message in dialog
                this.errorDocuments = [{
                    documentName: 'Error loading documents',
                    timestamp: new Date().toLocaleString(),
                    error: error?.error?.message || error?.message || 'Failed to load error details from server'
                }];
            }
        });
    }

    /**
     * Format skip date from API (numeric timestamp in milliseconds) to readable format
     * Expected format: "MM/DD/YYYY : HH:MMam/pm"
     * Example: 1770798879000 -> "12/11/2026 : 3:47pm"
     */
    private formatSkipDate(skipDate: number | string): string {
        if (!skipDate) return 'Unknown time';

        try {
            // Handle both numeric timestamp and string
            const date = new Date(skipDate);

            // Check if date is valid
            if (isNaN(date.getTime())) {
                return 'Invalid date';
            }

            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const day = date.getDate().toString().padStart(2, '0');
            const year = date.getFullYear();

            const hours = date.getHours();
            const minutes = date.getMinutes();
            const ampm = hours >= 12 ? 'pm' : 'am';
            const displayHours = hours % 12 || 12;
            const displayMinutes = minutes < 10 ? '0' + minutes : minutes;

            return `${month}/${day}/${year} : ${displayHours}:${displayMinutes}${ampm}`;
        } catch (e) {
            return String(skipDate); // Return as-is if parsing fails
        }
    }

    closeErrorDialog(): void {
        this.showErrorDialog = false;
    }

    retryFailedDocuments(): void {
        console.log('[DEBUG] Retry button clicked - starting retry of failed documents');

        // Close the error dialog immediately to provide user feedback
        this.closeErrorDialog();

        // Call the retry API
        this.globalProductParametersService.retrySkippedDocuments().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] Retry response:', response);

                if (response.status === 'NO_DOCUMENTS') {
                    // No documents to retry
                    console.log('[INFO] No pending documents to retry');
                    alert('No pending documents to retry');
                } else {
                    // Documents are being retried
                    const documentsCount = response.documentsToRetry || 0;
                    console.log(`[SUCCESS] Retry job started for ${documentsCount} documents`);
                    //alert(`Retry job started successfully for ${documentsCount} document(s)`);

                    // Update UI to show indexing status
                    this.statusData.indexingStatus = 'Indexing';
                    this.isStartButtonDisabled = true;
                    this.isStopButtonDisabled = false;
                    this.cdr.detectChanges();

                    // Start polling to track retry progress
                    this.startStatusPolling();

                    // Immediate refresh to get actual progress
                    setTimeout(() => {
                        this.loadBatchStatus();
                    }, 1000);
                }
            },
            error: (error: any) => {
                console.error('[ERROR] Error retrying failed documents:', error);
                const errorMessage = error?.error?.message || error?.message || 'Failed to retry documents';
                console.error('[ERROR]:', errorMessage);
                alert('Error: ' + errorMessage);
            }
        });
    }

    /**
     * Update button states based on batch job status
     */
    private updateButtonStates(status: string): void {
        switch (status) {
            case 'STARTED':
            case 'STARTING':
                // Job is running - disable Start, enable Stop
                this.isStartButtonDisabled = true;
                this.isStopButtonDisabled = false;
                break;
            case 'COMPLETED':
            case 'FAILED':
            case 'STOPPED':
                // Job is not running - enable Start, disable Stop
                this.isStartButtonDisabled = false;
                this.isStopButtonDisabled = true;
                break;
            default:
                // Default state - enable Start, disable Stop
                this.isStartButtonDisabled = false;
                this.isStopButtonDisabled = true;
        }
    }

    /**
     * Start the DMS Vector Sync batch job
     */
    startBatchJob(): void {
        console.log('[DEBUG] ========== START BUTTON CLICKED ==========');
        console.log('[DEBUG] Current tab:', this._activeSubTab);
        console.log('[DEBUG] Starting DMS Vector Sync batch job...');

        // Disable Start button immediately to prevent double-click
        this.isStartButtonDisabled = true;
        this.cdr.detectChanges(); // Force UI update

        this.globalProductParametersService.startDelaBatchJob().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] Batch job started successfully:', response);

                // Update button states - Start disabled, Stop enabled
                this.isStartButtonDisabled = true;
                this.isStopButtonDisabled = false;

                // Update status display optimistically
                this.statusData.indexingStatus = 'Indexing';

                // Trigger change detection after status update
                this.cdr.detectChanges();

                // Show success message in console (TODO: Add proper notification UI)
                console.log('[SUCCESS] DMS Vector Sync job started successfully');
                //alert('DMS Vector Sync job started successfully');

                // Immediate refresh to get actual progress from server
                console.log('[DEBUG] Calling immediate loadBatchStatus()...');
                this.loadBatchStatus();

                // Start auto-refresh polling for ongoing updates (10 second interval)
                console.log('[DEBUG] Starting status polling...');
                this.startStatusPolling();
            },
            error: (error: any) => {
                console.error('[ERROR] Error starting batch job:', error);

                // Re-enable Start button on error
                this.isStartButtonDisabled = false;
                this.isStopButtonDisabled = true;
                this.cdr.detectChanges();

                // Show error message
                const errorMessage = error?.error?.message || error?.message || 'Failed to start batch job';
                console.error('[ERROR]:', errorMessage);
                alert('Error: ' + errorMessage);
            }
        });
    }

    /**
     * Stop the running DMS Vector Sync batch job
     */
    stopBatchJob(): void {
        console.log('Stopping DMS Vector Sync batch job...');

        // Disable Stop button immediately to prevent double-click
        this.isStopButtonDisabled = true;

        this.globalProductParametersService.stopDelaBatchJob().subscribe({
            next: (response: any) => {
                console.log('Batch job stopped successfully:', response);

                // Update button states - Start enabled, Stop disabled
                this.isStartButtonDisabled = false;
                this.isStopButtonDisabled = true;

                // Update status display
                this.statusData.indexingStatus = 'Error'; // Stopped jobs show as Error per mapStatusFromResponse

                // Show success message in console (TODO: Add proper notification UI)
                console.log('SUCCESS: DMS Vector Sync job stopped successfully');
                alert('DMS Vector Sync job stopped successfully');

                // Reload status to get final counts
                setTimeout(() => {
                    this.loadBatchStatus();
                }, 2000);
            },
            error: (error: any) => {
                console.error('Error stopping batch job:', error);

                // Re-enable Stop button on error (job might still be running)
                this.isStopButtonDisabled = false;

                // Show error message
                const errorMessage = error?.error?.message || error?.message || 'Failed to stop batch job';
                console.error('ERROR:', errorMessage);
                alert('Error: ' + errorMessage);
            }
        });
    }

    /**
     * Start polling for status updates
     * Polls every 10 seconds while batch job is running
     */
    private startStatusPolling(): void {
        // Stop any existing polling first
        this.stopStatusPolling();

        console.log('[DEBUG] Starting status polling (10 second interval)');
        this.isPolling = true;

        // Create polling subscription using RxJS interval
        // Run inside Angular zone to ensure change detection triggers
        this.ngZone.run(() => {
            this.statusPollingSubscription = interval(this.POLLING_INTERVAL).subscribe(() => {
                console.log('[DEBUG] Polling status update at', new Date().toLocaleTimeString());
                this.loadBatchStatus();
            });
        });
    }

    /**
     * Stop polling for status updates
     * Called when batch completes, fails, stops, or component is destroyed
     */
    private stopStatusPolling(): void {
        if (this.statusPollingSubscription) {
            console.log('Stopping status polling');
            this.statusPollingSubscription.unsubscribe();
            this.statusPollingSubscription = null;
            this.isPolling = false;
        }
    }

    /**
     * Check if we should stop polling based on job status
     */
    private shouldStopPolling(status: string): boolean {
        return status === 'COMPLETED' ||
               status === 'FAILED' ||
               status === 'STOPPED' ||
               status === 'NEVER_RUN';
    }
}
