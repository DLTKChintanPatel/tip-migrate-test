import {Component, OnInit} from '@angular/core';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GlobalProductParametersService} from "../globalProductParameters.service";
import {TipSharedService} from "../../../../../../sharedTools/tipSharedService.service";
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GlobalProductParametersAIAgentComponent} from '../globalProductParametersAIAgent/globalProductParametersAIAgent.component';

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
export class GlobalProductParametersDelaStatusComponent extends GlobalProductParametersCommonController implements OnInit {
    domain: GlobalProductParametersDomain;
    private _activeSubTab: string = 'setup'; // Default to Setup tab

    // Getter and setter for activeSubTab to trigger API call when switching to status tab
    get activeSubTab(): string {
        return this._activeSubTab;
    }

    set activeSubTab(value: string) {
        this._activeSubTab = value;
        if (value === 'status') {
            this.loadBatchStatus();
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

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        private globalProductParametersService: GlobalProductParametersService,
        router: Router
    ) {
        super("globalProductParametersDelaStatus", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    loadBatchStatus(): void {
        this.globalProductParametersService.getBatchJobStatus().subscribe({
            next: (response: any) => {
                if (response.status === 'NEVER_RUN') {
                    // Job has never been executed
                    this.statusData.indexingStatus = 'Not Started';
                    this.statusData.indexingProgress.current = 0;
                    this.statusData.indexingProgress.total = 0;
                    this.statusData.failedDocuments.count = 0;
                    this.statusData.failedDocuments.hasErrors = false;
                    this.statusData.lastIndexedDocument.name = '';
                    this.statusData.lastIndexedDocument.timestamp = '';
                } else {
                    // Map the status from response
                    this.mapStatusFromResponse(response.status);

                    // Map indexing progress from steps
                    if (response.steps && response.steps.length > 0) {
                        const step = response.steps[0];
                        this.statusData.indexingProgress.total = step.readCount || 0;
                        this.statusData.indexingProgress.current = step.writeCount || 0;
                        this.statusData.failedDocuments.count = step.skipCount || 0;
                        this.statusData.failedDocuments.hasErrors = (step.skipCount || 0) > 0;
                    }

                    // For last indexed document, we don't have specific info in the response
                    // We can use endTime if available
                    if (response.endTime) {
                        const endDate = new Date(response.endTime);
                        this.statusData.lastIndexedDocument.timestamp = this.formatTimestamp(endDate);
                    }
                }
            },
            error: (error) => {
                console.error('Error loading batch status:', error);
                // Keep the default values on error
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
        // TODO: Replace with actual API call to fetch error details
        // Mock data for now - will be replaced with API call later
        this.errorDocuments = [
            { documentName: 'name.xls', timestamp: '11/12/2025 : 1:30pm', error: 'File format not supported' },
            { documentName: 'name.xls', timestamp: '11/12/2025 : 1:30pm', error: 'File format not supported' },
            { documentName: 'name.xls', timestamp: '11/12/2025 : 1:30pm', error: 'File format not supported' }
        ];
        this.showErrorDialog = true;
    }

    closeErrorDialog(): void {
        this.showErrorDialog = false;
    }

    retryFailedDocuments(): void {
        // TODO: Implement retry logic when backend endpoint is ready
        console.log('Retry failed documents');
        this.closeErrorDialog();
    }
}
