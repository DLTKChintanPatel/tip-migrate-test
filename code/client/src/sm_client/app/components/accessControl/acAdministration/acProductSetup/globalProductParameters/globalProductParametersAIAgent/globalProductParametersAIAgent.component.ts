import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {GlobalProductParametersService} from "../globalProductParameters.service";
import {MESSAGE_DIALOG_BOX} from '../../../../../common/enums-angular';
import lodash from 'lodash';
import {map} from 'rxjs/operators';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {TipAttributeDirectivesModule} from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'GPP-aiagent',
    templateUrl: './globalProductParametersAIAgent.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class GlobalProductParametersAIAgentComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;

    // API Key visibility toggles
    showEmbeddingApiKey: boolean = false;
    showCompletionApiKey: boolean = false;

    // Test connection progress flags
    testEmbeddingConnectionInProgress: boolean = false;
    testCompletionConnectionInProgress: boolean = false;

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        private globalProductParametersService: GlobalProductParametersService,
        router: Router
    ) {
        super("globalProductParametersAIAgent", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        } else {
            // Store the original indexing option from DB before applying defaults
            this.domain.originalIndexingOptionFromDB = this.domain.currentSelectedRecord.indexingOption;

            // If record already exists, initialize defaults
            this.initializeDefaults();

            // Use setTimeout to ensure defaults are set before cloning original
            setTimeout(() => {
                this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
                this.domain.saveDataDisable = true;
                this.domain.recordEdited = false;
            }, 0);
        }
    }

    // Override getGSetup to initialize defaults AFTER data loads
    getGSetup(): void {
        let params = {};
        this.tipSharedService.angularDataService.getGSetup(params).pipe(map(response => response.body))
            .subscribe(result => {
                if (result.message) {
                    this.showWarningMessage(result.message);
                } else {
                    if (result.gsetupSn) {
                        this.domain.currentSelectedRecord = result;
                    }

                    // Safety check for clientModuleList
                    if (this.domain.currentSelectedRecord.clientModuleList &&
                        Array.isArray(this.domain.currentSelectedRecord.clientModuleList)) {
                        this.domain.currentSelectedRecord.clientModuleList.sort((a, b) => a.name.localeCompare(b.name));
                    }

                    // Store the original indexing option from DB before applying defaults
                    this.domain.originalIndexingOptionFromDB = this.domain.currentSelectedRecord.indexingOption;

                    // Initialize defaults BEFORE cloning original
                    this.initializeDefaults();

                    // Use setTimeout to ensure Angular's change detection completes
                    // before we clone the original. This prevents ngModelChange events
                    // from being triggered during initialization.
                    setTimeout(() => {
                        this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        // Reset the edited flag after cloning
                        this.domain.saveDataDisable = true;
                        this.domain.recordEdited = false;
                    }, 0);
                }
            });
    }

    // Helper method to initialize default values
    private initializeDefaults(): void {
        if (!this.domain.currentSelectedRecord.indexingOption) {
            this.domain.currentSelectedRecord.indexingOption = 'all';
        }
        // Don't initialize documentTypes - let it remain null/undefined
        // The backend expects a String (JSON), not an array
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onFieldChange(): void {
        // CRITICAL FIX: Auto-set INDEX_START_DATE when "Index Only New Documents" is selected
        if (this.domain.currentSelectedRecord.indexingOption === 'newOnly') {
            // Set INDEX_START_DATE to current date (DD/MM/YYYY format - backend expects this!)
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const month = (today.getMonth() + 1).toString().padStart(2, '0');
            const year = today.getFullYear();
            this.domain.currentSelectedRecord.indexStartDate = `${day}/${month}/${year}`;
            console.log('[DEBUG] Auto-set INDEX_START_DATE for newOnly option (DD/MM/YYYY):', this.domain.currentSelectedRecord.indexStartDate);
        }
        // Clear INDEX_START_DATE when "Index All" is selected (not needed)
        else if (this.domain.currentSelectedRecord.indexingOption === 'all') {
            this.domain.currentSelectedRecord.indexStartDate = null;
            console.log('[DEBUG] Cleared INDEX_START_DATE for "all" option');
        }
        // For "fromDate", keep user-selected date (no change needed)

        this.domain.recordIsEdited();
    }

    toggleEmbeddingApiKeyVisibility(): void {
        this.showEmbeddingApiKey = !this.showEmbeddingApiKey;
    }

    toggleCompletionApiKeyVisibility(): void {
        this.showCompletionApiKey = !this.showCompletionApiKey;
    }

    // Embedding connection validation and test
    canTestEmbeddingConnection(): boolean {
        const record = this.domain.currentSelectedRecord;
        return !!(record.embeddingApiUrl &&
                  record.embeddingApiKey &&
                  record.aiAgentEmbeddingModel) &&
               !this.domain.viewOnly &&
               !this.testEmbeddingConnectionInProgress;
    }

    testEmbeddingConnection(): void {
        if (!this.canTestEmbeddingConnection()) {
            return;
        }

        this.testEmbeddingConnectionInProgress = true;

        const record = this.domain.currentSelectedRecord;
        const config = {
            endpoint: record.embeddingApiUrl,
            apiKey: record.embeddingApiKey,
            embeddingModel: record.aiAgentEmbeddingModel,
            rateLimit: record.aiAgentEmbeddingRateLimit
        };

        this.globalProductParametersService.testAIAgentConnection(config).subscribe({
            next: (response: any) => {
                if (response.success) {
                    this.tipSharedService.messageDialogBoxService.show(
                        response.message || this.vari[0].AI_AGENT_EMBEDDING_CONNECTION_SUCCESS || 'Embedding connection successful',
                        MESSAGE_DIALOG_BOX.OK
                    );
                } else {
                    this.tipSharedService.messageDialogBoxService.show(
                        response.message || this.vari[0].AI_AGENT_EMBEDDING_CONNECTION_FAILED || 'Embedding connection failed',
                        MESSAGE_DIALOG_BOX.OK
                    );
                }
                this.testEmbeddingConnectionInProgress = false;
            },
            error: (error) => {
                this.tipSharedService.messageDialogBoxService.show(
                    this.vari[0].AI_AGENT_EMBEDDING_CONNECTION_FAILED || 'Embedding Connection Failed',
                    MESSAGE_DIALOG_BOX.OK
                );
                this.testEmbeddingConnectionInProgress = false;
            }
        });
    }

    // Completion connection validation and test
    canTestCompletionConnection(): boolean {
        const record = this.domain.currentSelectedRecord;
        return !!(record.completionApiUrl &&
                  record.completionApiKey &&
                  record.aiAgentCompletionModel) &&
               !this.domain.viewOnly &&
               !this.testCompletionConnectionInProgress;
    }

    testCompletionConnection(): void {
        if (!this.canTestCompletionConnection()) {
            return;
        }

        this.testCompletionConnectionInProgress = true;

        const record = this.domain.currentSelectedRecord;
        const config = {
            endpoint: record.completionApiUrl,
            apiKey: record.completionApiKey,
            completionModel: record.aiAgentCompletionModel,
            maxTokens: record.aiAgentMaxTokens
        };

        this.globalProductParametersService.testAIAgentConnection(config).subscribe({
            next: (response: any) => {
                if (response.success) {
                    this.tipSharedService.messageDialogBoxService.show(
                        response.message || this.vari[0].AI_AGENT_COMPLETION_CONNECTION_SUCCESS || 'Completion connection successful',
                        MESSAGE_DIALOG_BOX.OK
                    );
                } else {
                    this.tipSharedService.messageDialogBoxService.show(
                        response.message || this.vari[0].AI_AGENT_COMPLETION_CONNECTION_FAILED || 'Completion connection failed',
                        MESSAGE_DIALOG_BOX.OK
                    );
                }
                this.testCompletionConnectionInProgress = false;
            },
            error: (error) => {
                this.tipSharedService.messageDialogBoxService.show(
                    this.vari[0].AI_AGENT_COMPLETION_CONNECTION_FAILED || 'Completion Connection Failed',
                    MESSAGE_DIALOG_BOX.OK
                );
                this.testCompletionConnectionInProgress = false;
            }
        });
    }

    // Document Type helper methods
    getSelectedDocumentTypes(): string[] {
        if (!this.domain.currentSelectedRecord.documentTypes) {
            return [];
        }
        // Handle both array and string (JSON) formats
        if (Array.isArray(this.domain.currentSelectedRecord.documentTypes)) {
            return this.domain.currentSelectedRecord.documentTypes;
        }
        try {
            return JSON.parse(this.domain.currentSelectedRecord.documentTypes);
        } catch (e) {
            return [];
        }
    }

    getDocumentTypeLabel(type: string): string {
        const labels: { [key: string]: string } = {
            'word': 'Word Processing',
            'pdf': 'PDF',
            'images': 'Imaging',
            'excel': 'XLS',
            'powerpoint': 'PowerPoint',
            'text': 'Text Files'
        };
        return labels[type] || type;
    }

    isDocumentTypeSelected(type: string): boolean {
        return this.getSelectedDocumentTypes().includes(type);
    }

    onDocumentTypeSelect(event: any): void {
        const selectedType = event.target.value;
        if (selectedType && !this.isDocumentTypeSelected(selectedType)) {
            const currentTypes = this.getSelectedDocumentTypes();
            currentTypes.push(selectedType);
            this.domain.currentSelectedRecord.documentTypes = currentTypes;
            this.onFieldChange();
        }
        // Reset dropdown
        event.target.value = '';
    }

    removeDocumentType(type: string): void {
        const currentTypes = this.getSelectedDocumentTypes();
        const index = currentTypes.indexOf(type);
        if (index > -1) {
            currentTypes.splice(index, 1);
            this.domain.currentSelectedRecord.documentTypes = currentTypes;
            this.onFieldChange();
        }
    }
}
