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
    styleUrls: ['./globalProductParametersDelaStatus.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersAIAgentComponent
    ]
})
export class GlobalProductParametersDelaStatusComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;
    vari: any[];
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
        },
        elapsedFormatted: '',   // Human-readable elapsed time  (e.g. "3 minutes 12 seconds")
        totalDocumentsInDB: 0   // Grand total of REL documents in DM_DOCUMENT
    };

    // Error dialog state
    showErrorDialog = false;
    errorDocuments: Array<{documentName: string, timestamp: string, error: string}> = [];
    isLoadingErrorDocuments = false; // Loading state for error documents

    // Button states for Enable/Disable toggle
    indexingEnabled = false;  // master toggle: DELA on/off (controls icon + overall access)
    schedulerEnabled = false; // indexing button: scheduled batch on/off (independent of master toggle)
    isRunOnce = false;        // true when Run Once is active (disables Enable button)
    screenIsViewOnly = false; // View-only mode (disables all buttons)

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
        this.vari = this.angularDataService.returnLanguage();

        // Load initial scheduler status to set button state correctly
        this.loadSchedulerStatus();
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
                    this.statusData.indexingStatus = 'Not Started';
                    this.statusData.indexingProgress.current = 0;
                    this.statusData.indexingProgress.total = 0;
                    this.statusData.totalDocumentsInDB = response.totalDocumentsInDB || 0;
                    this.statusData.failedDocuments.count = 0;
                    this.statusData.failedDocuments.hasErrors = false;
                    this.statusData.lastIndexedDocument.name = '';
                    this.statusData.lastIndexedDocument.timestamp = '';
                    this.statusData.elapsedFormatted = '';
                    this.isRunOnce = false;
                    if (this.shouldStopPolling(response.status)) {
                        this.stopStatusPolling();
                    }
                } else {
                    // Map the status from response
                    this.mapStatusFromResponse(response.status);

                    // --- Progress ---
                    // Use totalDocumentsInDB as the real denominator so the progress bar
                    // shows meaningful % even at the start of a large historical run.
                    // Fall back to readCount when totalDocumentsInDB is unavailable.
                    const totalInDB: number = response.totalDocumentsInDB || 0;
                    this.statusData.totalDocumentsInDB = totalInDB;

                    if (response.steps && response.steps.length > 0) {
                        const step = response.steps[0];

                        // --- NUMERATOR ---
                        // Ground-truth: actual COUNT(*) from dela_documents SQLite.
                        // More reliable than step.fileCount (flushed only at chunk commits)
                        // and checkpointSuccess (overcounts due to retries).
                        const indexedCount: number = response.indexedDocumentCount || 0;

                        // --- FAILURES ---
                        // Ground-truth: PENDING rows in dela_skipped_documents.
                        // Spring Batch step.skipCount only tracks current-execution
                        // fault-tolerance path skips — not writer-internal failures or
                        // failures from previous runs.
                        const failedCount: number = (response.pendingSkippedCount != null)
                            ? response.pendingSkippedCount
                            : (step.skipCount || 0);

                        // Failures from THIS run only — safe to use in denominator calculation.
                        // failedCount (above) includes stale PENDING rows from old runs which
                        // would inflate the denominator. currentRunFailedCount is scoped to the
                        // current job_execution_id by the backend.
                        const currentRunFailed: number = response.currentRunFailedCount || 0;

                        // --- DENOMINATOR ---
                        // scopeFilteredTotal is computed by the backend from G_SETUP:
                        //   "all"              → COUNT(REL docs)
                        //   "fromDate"         → COUNT(REL docs WHERE DATE_RELEASED >= INDEX_START_DATE)
                        //   "newOnly"          → COUNT(REL docs WHERE DATE_RELEASED >= today-midnight)
                        //
                        // For scoped modes (newOnly/fromDate), scopeFilteredTotal IS the denominator.
                        // Do NOT fall back to totalInDB — it counts all REL docs regardless of scope,
                        // which inflates the denominator (e.g. "1 of 133" instead of "1 of 1").
                        //
                        // For all mode: keep the existing fallback chain since there is no scope.
                        const indexingOption: string = response.indexingOption || 'all';
                        const scopeCount: number = response.scopeFilteredTotal || 0;

                        // A terminal job is one that has finished running (any outcome).
                        // For terminal jobs the live scopeFilteredTotal reflects the CURRENT
                        // config at poll time, not the scope that was active when the job ran.
                        // "newOnly" uses today-midnight: docs indexed yesterday are no longer
                        // "in scope", making scopeCount=0 → Math.min(12, 0) = 0 → "0 of 1".
                        // Fix: for terminal jobs show indexedCount directly; skip the cap.
                        const isTerminalStatus: boolean = response.status === 'COMPLETED' ||
                            response.status === 'FAILED' || response.status === 'STOPPED';

                        let denominator: number;
                        let displayCurrent: number;

                        if (indexingOption === 'newOnly' || indexingOption === 'fromDate') {
                            if (isTerminalStatus) {
                                // Job finished: denominator = indexed + ALL pending failures.
                                // Do NOT use scopeCount — it is a live DM_DOCUMENT query that grows
                                // as new docs are released today, inflating the denominator silently.
                                // Use failedCount (all PENDING) not currentRunFailed — indexedCount
                                // is now accurate (NOT EXISTS excludes stale PENDING rows from
                                // dela_documents), so including all outstanding failures makes the
                                // numbers consistent: e.g. "146 of 149, 3 failed" instead of the
                                // contradictory "146 of 146" with "3 failed" banner.
                                const totalAttempted: number = indexedCount + failedCount;
                                denominator = Math.max(totalAttempted, 1);
                                displayCurrent = indexedCount;
                            } else {
                                // Job running: cap current at scope to prevent >100% when
                                // SQLite has historical docs from prior full-index runs
                                // (Root Cause 3, deferred).
                                denominator = Math.max(scopeCount, 1);
                                displayCurrent = Math.min(indexedCount, scopeCount);
                            }
                        } else {
                            // 'all' mode: fallback chain handles cases where scope query failed.
                            const scopeTotal: number = scopeCount > 0
                                ? scopeCount
                                : (totalInDB > 0 ? totalInDB : (step.readCount || 0));
                            denominator = Math.max(scopeTotal, indexedCount, 1);
                            if (isTerminalStatus && response.status === 'COMPLETED') {
                                // COMPLETED: indexedCount (COUNT(*) FROM dela_documents) overcounts
                                // after retries because prior-run rows remain in the table.
                                // Ground truth: denominator minus still-failing docs.
                                displayCurrent = Math.max(0, denominator - failedCount);
                            } else {
                                // STARTED/STOPPED: during a retry, indexedCount overcounts because
                                // dela_documents accumulates rows from all runs. Use the smaller of
                                // the two estimates: raw count vs (denominator - current failures).
                                // Fresh runs: failedCount=0 so denominator-failedCount=denominator,
                                //   Math.min picks indexedCount (correct).
                                // Retry runs: indexedCount is inflated, Math.min picks the lower
                                //   denominator-failedCount value (correct).
                                displayCurrent = Math.min(indexedCount, Math.max(0, denominator - failedCount));
                            }
                        }

                        this.statusData.indexingProgress.current = displayCurrent;
                        this.statusData.indexingProgress.total   = denominator;
                        this.statusData.failedDocuments.count    = failedCount;
                        this.statusData.failedDocuments.hasErrors = failedCount > 0;
                    }

                    // --- Elapsed time ---
                    this.statusData.elapsedFormatted = response.elapsedFormatted || '';

                    // --- Last indexed document ---
                    // Primary: file_name + indexed_date from dela_documents (ground truth).
                    // Fallback: checkpoint DMSN when the SQLite table returned nothing yet.
                    if (response.lastIndexedFileName) {
                        this.statusData.lastIndexedDocument.name = response.lastIndexedFileName;
                        this.statusData.lastIndexedDocument.timestamp = response.lastIndexedAt
                            ? this.formatTimestamp(new Date(response.lastIndexedAt))
                            : '';
                    } else if (response.checkpointLastDmsn && response.checkpointLastDmsn > 0) {
                        const bu = response.checkpointLastBu ? ` (${response.checkpointLastBu})` : '';
                        this.statusData.lastIndexedDocument.name = `DMSN: ${response.checkpointLastDmsn}${bu}`;
                        this.statusData.lastIndexedDocument.timestamp = '';
                    } else {
                        this.statusData.lastIndexedDocument.name = '';
                        this.statusData.lastIndexedDocument.timestamp = '';
                    }

                    this.updateRunOnceState(response.status);

                    // Auto-start polling when navigating to the tab during a running job.
                    // Never poll when DELA is disabled — the batch has been stopped server-side.
                    if (!this.shouldStopPolling(response.status) && !this.isPolling && this.indexingEnabled) {
                        console.log(`[DEBUG] Job is ${response.status} - auto-starting polling`);
                        this.startStatusPolling();
                    }

                    if (this.shouldStopPolling(response.status)) {
                        console.log(`[DEBUG] Job status is ${response.status} - stopping polling`);
                        this.stopStatusPolling();
                    }
                }

                console.log('[DEBUG] Updated statusData:', JSON.stringify(this.statusData, null, 2));
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('[ERROR] Error loading batch status:', error);
                this.isRunOnce = false;
                this.cdr.detectChanges();
            }
        });
    }

    /**
     * Load scheduler enabled status from backend
     * This determines if DELA auto-scheduling is enabled (DELA_ENABLED flag)
     */
    loadSchedulerStatus(): void {
        console.log('[DEBUG] loadSchedulerStatus() called');
        this.globalProductParametersService.getDelaEnabledStatus().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] Scheduler status response received:', response);

                this.indexingEnabled = response.enabled === true;
                this.schedulerEnabled = response.enabled === true;

                console.log('[DEBUG] Scheduler enabled status:', this.indexingEnabled);

                // Trigger change detection
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('[ERROR] Error loading scheduler status:', error);
                this.indexingEnabled = false;
                this.schedulerEnabled = false;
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
            case 'STOPPED':
                this.statusData.indexingStatus = 'Stopped';
                break;
            case 'FAILED':
            case 'UNKNOWN':
                this.statusData.indexingStatus = 'Error';
                break;
            default:
                this.statusData.indexingStatus = 'Not Started';
        }
    }

    private formatTimestamp(date: Date): string {
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day   = date.getDate().toString().padStart(2, '0');
        const year  = date.getFullYear();
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'pm' : 'am';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
        return `${month}/${day}/${year} : ${displayHours}:${displayMinutes}${ampm}`;
    }

    /**
     * Update Run Once state based on batch job status
     * NOTE: This does NOT update indexingEnabled (scheduler enable/disable button)
     * because that should be controlled by the DELA_ENABLED flag, not batch job status
     */
    private updateRunOnceState(status: string): void {
        switch (status) {
            case 'STARTED':
            case 'STARTING':
                // Job is running
                this.isRunOnce = true;
                break;
            case 'COMPLETED':
            case 'FAILED':
            case 'STOPPED':
                // Job is not running
                this.isRunOnce = false;
                break;
            default:
                // Default state
                this.isRunOnce = false;
        }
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
            case 'Stopped':
                return 'status-stopped';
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
                this.cdr.detectChanges();

                // Show message if no documents found
                if (this.errorDocuments.length === 0) {
                    console.log('No failed documents found');
                }
            },
            error: (error: any) => {
                console.error('Error loading skipped documents:', error);
                this.isLoadingErrorDocuments = false;
                this.cdr.detectChanges();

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
                    this.indexingEnabled = true;
                    this.isRunOnce = false;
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
     * Toggle batch indexing status (Enable/Disable)
     * Similar to DPM Results changeStatus() method
     */
    toggleBatchStatus(): void {
        if (this.indexingEnabled) {
            // Currently enabled - call disable (stop)
            console.log('[DEBUG] Disabling (stopping) DMS Vector Sync batch job...');
            this.disableBatchJob();
        } else {
            // Currently disabled - call enable (start)
            console.log('[DEBUG] Enabling (starting) DMS Vector Sync batch job...');
            this.enableBatchJob();
        }
    }

    /**
     * Toggle scheduled indexing on/off — controlled by "Enable/Disable Indexing" button.
     * Does NOT update indexingEnabled so the master toggle visual stays unchanged.
     * Dispatches dela-status-changed to hide/show the sidebar icon.
     */
    toggleScheduler(): void {
        if (this.schedulerEnabled) {
            this.schedulerEnabled = false;
            this.cdr.detectChanges();
            this.globalProductParametersService.disableDelaScheduler().subscribe({
                next: () => {
                    this.schedulerEnabled = false;
                    this.cdr.detectChanges();
                    window.dispatchEvent(new CustomEvent('dela-status-changed', { detail: { enabled: false } }));
                },
                error: () => {
                    this.schedulerEnabled = true; // revert on error
                    this.cdr.detectChanges();
                }
            });
        } else {
            if (this.domain.validateDelaSetupForEnable && !this.domain.validateDelaSetupForEnable()) {
                return;
            }
            this.schedulerEnabled = true;
            this.cdr.detectChanges();
            this.globalProductParametersService.enableDelaScheduler().subscribe({
                next: () => {
                    this.schedulerEnabled = true;
                    this.cdr.detectChanges();
                    window.dispatchEvent(new CustomEvent('dela-status-changed', { detail: { enabled: true } }));
                },
                error: () => {
                    this.schedulerEnabled = false; // revert on error
                    this.cdr.detectChanges();
                }
            });
        }
    }

    /**
     * Enable DELA auto-scheduling
     * Sets DELA_ENABLED = 1 in G_SETUP table
     * The scheduler will automatically run batch jobs every 12 hours
     */
    private enableBatchJob(): void {
        console.log('[DEBUG] ========== ENABLE SCHEDULER BUTTON CLICKED ==========');
        console.log('[DEBUG] Enabling DELA auto-scheduling (12-hour interval)...');

        // GAP-1/GAP-2 fix: validate setup fields before enabling.
        // Uses validateDelaSetupForEnable (registered by AIAgent) which also blocks when
        // no DELA data has been configured at all (unlike validateDelaSetup used by Save).
        if (this.domain.validateDelaSetupForEnable && !this.domain.validateDelaSetupForEnable()) {
            return;
        }

        // Update button state immediately to prevent double-click
        this.indexingEnabled = true;
        this.cdr.detectChanges();

        this.globalProductParametersService.enableDelaScheduler().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] DELA auto-scheduler ENABLED successfully:', response);

                // Update button states
                this.indexingEnabled = true;
                this.isRunOnce = false;

                // Trigger change detection
                this.cdr.detectChanges();

                // Show success message
                console.log('[SUCCESS] DELA auto-scheduling enabled');
                console.log('[INFO] Batch job will run automatically every 12 hours (12:00 AM, 12:00 PM)');

                // Reload scheduler status to confirm the change
                this.loadSchedulerStatus();

                // Notify app component to update DELA icon state
                console.log('[DelaStatus] ===== DISPATCHING dela-status-changed EVENT (ENABLED) =====');
                const enableEvent = new CustomEvent('dela-status-changed', { detail: { enabled: true } });
                console.log('[DelaStatus] Event detail:', enableEvent.detail);
                window.dispatchEvent(enableEvent);
                console.log('[DelaStatus] Event dispatched successfully');
            },
            error: (error: any) => {
                console.error('[ERROR] Error enabling DELA scheduler:', error);

                // Revert button state on error
                this.indexingEnabled = false;
                this.isRunOnce = false;
                this.cdr.detectChanges();

                // Show error message
                const errorMessage = error?.error?.message || error?.message || 'Failed to enable auto-scheduling';
                console.error('[ERROR]:', errorMessage);
                alert('Error: ' + errorMessage);
            }
        });
    }

    /**
     * Disable DELA auto-scheduling
     * Sets DELA_ENABLED = 0 in G_SETUP table
     * The scheduler will NOT run batch jobs automatically
     * Note: This does NOT stop a currently running job
     */
    private disableBatchJob(): void {
        console.log('[DEBUG] ========== DISABLE SCHEDULER BUTTON CLICKED ==========');
        console.log('[DEBUG] Disabling DELA auto-scheduling...');

        // Update button state immediately to prevent double-click
        this.indexingEnabled = false;
        this.cdr.detectChanges();

        this.globalProductParametersService.disableDelaScheduler().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] DELA auto-scheduler DISABLED successfully:', response);

                // Update button states
                this.indexingEnabled = false;
                this.isRunOnce = false;

                // Trigger change detection
                this.cdr.detectChanges();

                // Show success message
                console.log('[SUCCESS] DELA auto-scheduling disabled');
                console.log('[INFO] Batch job will NOT run automatically');

                // Reload scheduler status to confirm the change
                this.loadSchedulerStatus();

                // Notify app component to update DELA icon state
                console.log('[DelaStatus] ===== DISPATCHING dela-status-changed EVENT (DISABLED) =====');
                const disableEvent = new CustomEvent('dela-status-changed', { detail: { enabled: false } });
                console.log('[DelaStatus] Event detail:', disableEvent.detail);
                window.dispatchEvent(disableEvent);
                console.log('[DelaStatus] Event dispatched successfully');
            },
            error: (error: any) => {
                console.error('[ERROR] Error disabling DELA scheduler:', error);

                // Revert button state on error
                this.indexingEnabled = true;
                this.cdr.detectChanges();

                // Show error message
                const errorMessage = error?.error?.message || error?.message || 'Failed to disable auto-scheduling';
                console.error('[ERROR]:', errorMessage);
                alert('Error: ' + errorMessage);
            }
        });
    }

    /**
     * Trigger Run Once - start batch job for one-time execution
     * Similar to DPM Results triggerRunOnce() method
     */
    triggerRunOnce(): void {
        console.log('[DEBUG] ========== RUN ONCE BUTTON CLICKED ==========');
        console.log('[DEBUG] Triggering one-time batch job execution...');

        // GAP-1/GAP-2 fix: same validation guard as enableBatchJob — Run Once with an
        // unconfigured or invalid setup would fail on every document.
        if (this.domain.validateDelaSetupForEnable && !this.domain.validateDelaSetupForEnable()) {
            return;
        }

        // Set Run Once state immediately
        this.isRunOnce = true;
        this.cdr.detectChanges();

        this.globalProductParametersService.startDelaBatchJob().subscribe({
            next: (response: any) => {
                console.log('[DEBUG] Run Once job started successfully:', response);

                // Reset progress counters so the UI doesn't show stale values from a previous run
                this.statusData.indexingProgress.current = 0;
                this.statusData.indexingProgress.total = 0;
                this.statusData.failedDocuments.count = 0;
                this.statusData.failedDocuments.hasErrors = false;
                this.statusData.lastIndexedDocument.name = '';
                this.statusData.lastIndexedDocument.timestamp = '';

                // Update status
                this.statusData.indexingStatus = 'Indexing';
                this.cdr.detectChanges();

                // Show success message
                console.log('[SUCCESS] Run Once job started successfully');

                // Do NOT call loadBatchStatus() here — doing so immediately overwrites the
                // reset values above with the server's stale previous-run data (the new job
                // hasn't started writing yet). Let polling handle the first real update.
                // Start polling to track progress
                this.startStatusPolling();
            },
            error: (error: any) => {
                console.error('[ERROR] Error starting Run Once job:', error);

                // Revert Run Once state on error
                this.isRunOnce = false;
                this.cdr.detectChanges();

                // Show error message
                const errorMessage = error?.error?.message || error?.message || 'Failed to start Run Once job';
                console.error('[ERROR]:', errorMessage);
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
