import {Component, OnDestroy, OnInit, Input, Output, EventEmitter, ChangeDetectorRef} from '@angular/core';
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
    styleUrls: ['./globalProductParametersAIAgent.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class GlobalProductParametersAIAgentComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;
    vari: any[];

    // Batch job control inputs (from parent DelaStatus component)
    @Input() indexingEnabled: boolean = false;   // master toggle state (DELA on/off)
    @Input() schedulerEnabled: boolean = false;  // scheduled indexing on/off (independent of toggle)
    @Input() isRunOnce: boolean = false;
    @Input() screenIsViewOnly: boolean = false;

    // Batch job control outputs (to parent DelaStatus component)
    @Output() onToggleBatchStatus = new EventEmitter<void>();  // master toggle
    @Output() onToggleScheduler = new EventEmitter<void>();    // Enable/Disable Indexing button
    @Output() onTriggerRunOnce = new EventEmitter<void>();

    // API Key visibility toggles
    showEmbeddingApiKey: boolean = false;
    showCompletionApiKey: boolean = false;

    // Test connection progress flags
    testEmbeddingConnectionInProgress: boolean = false;
    testCompletionConnectionInProgress: boolean = false;

    // Per-section error arrays — used only for inline red-border control
    embeddingValidationErrors: string[] = [];
    embeddingValidated: boolean = false;
    completionValidationErrors: string[] = [];
    completionValidated: boolean = false;
    indexingValidationErrors: string[] = [];
    indexingValidated: boolean = false;

    // Single combined popup shown for all sections
    combinedValidationErrors: string[] = [];
    showValidationErrors: boolean = false;
    validationErrorsDocked: boolean = false;  // false = top-right (absolute), true = bottom (fixed)

    // Custom success dialog (replaces generic messageDialogBoxService for connection success)
    showConnectionSuccess: boolean = false;
    connectionSuccessMessage: string = '';

    // Custom failure dialog (replaces generic messageDialogBoxService for connection failure)
    showConnectionFailure: boolean = false;
    connectionFailureMessage: string = '';

    // Auto-close timer — shared by both connection dialogs (only one can be open at a time)
    private autoCloseTimer: any = null;

    get formDisabled(): boolean {
        return !this.indexingEnabled || this.domain.viewOnly;
    }

    constructor(
        globalProductParametersDomain: GlobalProductParametersDomain,
        tipSharedService: TipSharedService,
        private globalProductParametersService: GlobalProductParametersService,
        router: Router,
        private cdr: ChangeDetectorRef
    ) {
        super("globalProductParametersAIAgent", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.angularDataService.returnLanguage();

        // Register this component's validation so the parent saveData() can call it before saving
        this.domain.validateDelaSetup = () => this.validateAllDelaFields();
        // Register stricter validation for Enable / Run Once — blocks when DELA is not configured at all
        this.domain.validateDelaSetupForEnable = () => this.validateAllDelaFieldsForEnable();
        // Register reset so cancelData() in parent can clear validation state (red borders + popup)
        this.domain.resetDelaValidation = () => this.closeValidationErrors();
        // Register cancel callback so parent can trigger this component's own CD after record revert
        // (router-outlet subtree is not reached by parent's detectChanges())
        this.domain.onCancelRecord = () => this.cdr.detectChanges();

        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            // Pre-set 'newOnly' synchronously before async getGSetup() call.
            // Without this, the radio group has indexingOption=undefined during the HTTP round-trip
            // and the browser defaults to the first radio button ('all') visually.
            this.initializeDefaults();
            this.getGSetup();
        } else {
            // Store the original indexing option from DB before applying defaults
            this.domain.originalIndexingOptionFromDB = this.domain.currentSelectedRecord.indexingOption;

            // If record already exists, initialize defaults
            this.initializeDefaults();

            // Use setTimeout to ensure defaults are set before cloning original.
            // Guard: if the user has unsaved edits and navigates back to this tab,
            // do NOT overwrite currentSelectedRecordOriginal — cancel must still revert
            // to the last saved value, not the in-progress edits.
            setTimeout(() => {
                if (!this.domain.recordEdited) {
                    this.domain.currentSelectedRecordOriginal = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveDataDisable = true;
                }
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
            this.domain.currentSelectedRecord.indexingOption = 'newOnly';  // spec JMW-0008.042: default is newOnly
        }
        // Don't initialize documentTypes - let it remain null/undefined
        // The backend expects a String (JSON), not an array
    }

    ngOnDestroy(): void {
        clearTimeout(this.autoCloseTimer); // Risk 1: prevent timer firing on destroyed component
        // Unregister so other tabs aren't blocked by Dela validation
        this.domain.validateDelaSetup = null;
        this.domain.validateDelaSetupForEnable = null;
        super.onDestroy();
    }

    // Called by the parent saveData() via domain.validateDelaSetup before persisting.
    // Returns true if validation passes (or Dela is not yet configured), false if errors exist.
    validateAllDelaFields(): boolean {
        const record = this.domain.currentSelectedRecord;

        // Skip Dela validation entirely when no fields have been configured yet
        const hasAnyDelaData = record.embeddingApiUrl || record.embeddingApiKey ||
                               record.aiAgentEmbeddingModel || record.completionApiUrl ||
                               record.completionApiKey || record.aiAgentCompletionModel ||
                               record.aiAgentEmbeddingRateLimit || record.aiAgentMaxTokens;

        if (!hasAnyDelaData) {
            return true;
        }

        const embeddingValid = this.validateEmbeddingFields();
        const completionValid = this.validateCompletionFields();
        const indexingValid = this.validateIndexingFields();
        return embeddingValid && completionValid && indexingValid;
    }

    // Called before Enable or Run Once (not Save).
    // Unlike validateAllDelaFields(), this blocks when NO fields are configured at all —
    // enabling an unconfigured DELA would cause the batch job to fail on every document.
    validateAllDelaFieldsForEnable(): boolean {
        const record = this.domain.currentSelectedRecord;
        const hasAnyDelaData = !!(record.embeddingApiUrl || record.embeddingApiKey ||
                                   record.aiAgentEmbeddingModel || record.completionApiUrl ||
                                   record.completionApiKey || record.aiAgentCompletionModel ||
                                   record.aiAgentEmbeddingRateLimit || record.aiAgentMaxTokens);
        if (!hasAnyDelaData) {
            this.combinedValidationErrors = ['DELA is not configured. Please fill in all required setup fields before enabling.'];
            this.showValidationErrors = true;
            return false;
        }
        return this.validateAllDelaFields();
    }

    onFieldChange(): void {
        // CRITICAL FIX: Auto-set INDEX_START_DATE when "Index Only New Documents" is selected
        if (this.domain.currentSelectedRecord.indexingOption === 'newOnly') {
            // Set INDEX_START_DATE to current date (MM/DD/YYYY format - TIP standard)
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const month = (today.getMonth() + 1).toString().padStart(2, '0');
            const year = today.getFullYear();
            this.domain.currentSelectedRecord.indexStartDate = `${month}/${day}/${year}`;
            console.log('[DEBUG] Auto-set INDEX_START_DATE for newOnly option (MM/DD/YYYY):', this.domain.currentSelectedRecord.indexStartDate);
        }
        // Clear INDEX_START_DATE when "Index All" is selected (not needed)
        else if (this.domain.currentSelectedRecord.indexingOption === 'all') {
            this.domain.currentSelectedRecord.indexStartDate = null;
            console.log('[DEBUG] Cleared INDEX_START_DATE for "all" option');
        }
        // For "fromDate", keep user-selected date (no change needed)

        // Re-run validation if already triggered, keeping error popup in sync with current values
        if (this.embeddingValidated) {
            this.validateEmbeddingFields();
        }
        if (this.completionValidated) {
            this.validateCompletionFields();
        }

        this.domain.recordIsEdited();
    }

    toggleEmbeddingApiKeyVisibility(): void {
        this.showEmbeddingApiKey = !this.showEmbeddingApiKey;
    }

    toggleCompletionApiKeyVisibility(): void {
        this.showCompletionApiKey = !this.showCompletionApiKey;
    }

    // Fix: right-click paste on password inputs fires 'change' (not 'input'), so Angular's
    // ngModel does not update until blur. Read the DOM value after the browser applies
    // the paste, sync it to the model manually, then trigger validation.
    onApiKeyPaste(event: ClipboardEvent, field: 'embeddingApiKey' | 'completionApiKey'): void {
        setTimeout(() => {
            const input = event.target as HTMLInputElement;
            this.domain.currentSelectedRecord[field] = input.value;
            this.onFieldChange();
        }, 0);
    }

    // ─── Inline field-validity helpers ────────────────────────────────────────

    isEmbeddingUrlInvalid(): boolean {
        const url = this.domain.currentSelectedRecord?.embeddingApiUrl;
        return !url || !url.trim() || !/^https?:\/\/.+/.test(url.trim());
    }

    isEmbeddingKeyInvalid(): boolean {
        const key = this.domain.currentSelectedRecord?.embeddingApiKey;
        return !key || !key.trim();
    }

    isEmbeddingModelInvalid(): boolean {
        const model = this.domain.currentSelectedRecord?.aiAgentEmbeddingModel;
        return !model || !model.trim();
    }

    isCompletionUrlInvalid(): boolean {
        const url = this.domain.currentSelectedRecord?.completionApiUrl;
        return !url || !url.trim() || !/^https?:\/\/.+/.test(url.trim());
    }

    isCompletionKeyInvalid(): boolean {
        const key = this.domain.currentSelectedRecord?.completionApiKey;
        return !key || !key.trim();
    }

    isCompletionModelInvalid(): boolean {
        const model = this.domain.currentSelectedRecord?.aiAgentCompletionModel;
        return !model || !model.trim();
    }

    isRateLimitInvalid(): boolean {
        const rateLimit = this.domain.currentSelectedRecord?.aiAgentEmbeddingRateLimit;
        return rateLimit == null || (rateLimit as any) === '' || isNaN(rateLimit as number) || rateLimit <= 0 || rateLimit > 1000;
    }

    isMaxTokensInvalid(): boolean {
        const maxTokens = this.domain.currentSelectedRecord?.aiAgentMaxTokens;
        return maxTokens == null || (maxTokens as any) === '' || isNaN(maxTokens as number) || maxTokens <= 0 || maxTokens > 100000;
    }

    isDocumentTypesInvalid(): boolean {
        return this.getSelectedDocumentTypes().length === 0;
    }

    isIndexStartDateInvalid(): boolean {
        if (this.domain.currentSelectedRecord?.indexingOption !== 'fromDate') {
            return false;
        }
        const date = this.domain.currentSelectedRecord?.indexStartDate;
        if (!date || !date.trim()) {
            return true;
        }
        // Must match MM/DD/YYYY where month 01-12 and day 01-31
        const match = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/.test(date.trim());
        return !match;
    }

    // ─── Validation popup logic ────────────────────────────────────────────────

    validateEmbeddingFields(): boolean {
        const errors: string[] = [];
        const urlInvalid = this.isEmbeddingUrlInvalid();
        const keyInvalid = this.isEmbeddingKeyInvalid();

        if (urlInvalid) {
            errors.push('Your Embedding API URL is incorrect. Please try again.');
        }
        if (keyInvalid) {
            errors.push('Your Embedding API Key is incorrect. Please try again.');
        }
        if (urlInvalid && keyInvalid) {
            errors.push('Both Embedding API URL and Key need to be correctly entered to test connection.');
        }
        if (this.isEmbeddingModelInvalid()) {
            errors.push('Please enter an embedding model.');
        }

        // JMW-0009.11: Rate Limit must be > 0 and ≤ 1000
        const rateLimit = this.domain.currentSelectedRecord?.aiAgentEmbeddingRateLimit;
        if (rateLimit == null || rateLimit === '' as any || isNaN(rateLimit as number) || rateLimit <= 0 || rateLimit > 1000) {
            errors.push('Rate Limit must be a value greater than 0 and no more than 1000.');
        }

        this.embeddingValidationErrors = errors;
        this.embeddingValidated = true;
        this.updateCombinedErrors();
        return errors.length === 0;
    }

    validateCompletionFields(): boolean {
        const errors: string[] = [];
        const urlInvalid = this.isCompletionUrlInvalid();
        const keyInvalid = this.isCompletionKeyInvalid();

        if (urlInvalid) {
            errors.push('Your Completion API URL is incorrect. Please try again.');
        }
        if (keyInvalid) {
            errors.push('Your Completion API Key is incorrect. Please try again.');
        }
        if (urlInvalid && keyInvalid) {
            errors.push('Both Completion API URL and Key need to be correctly entered to test connection.');
        }
        if (this.isCompletionModelInvalid()) {
            errors.push('Please enter a completion model.');
        }

        // JMW-0009.21: Max Tokens must be > 0 and ≤ 100000
        const maxTokens = this.domain.currentSelectedRecord?.aiAgentMaxTokens;
        if (maxTokens == null || maxTokens === '' as any || isNaN(maxTokens as number) || maxTokens <= 0 || maxTokens > 100000) {
            errors.push('Max Tokens per Response must be a value greater than 0 and no more than 100,000.');
        }

        // JMW-0009.19: At least one Document Type must be selected
        if (this.getSelectedDocumentTypes().length === 0) {
            errors.push('Please select at least one Document Type.');
        }

        this.completionValidationErrors = errors;
        this.completionValidated = true;
        this.updateCombinedErrors();
        return errors.length === 0;
    }

    validateIndexingFields(): boolean {
        const errors: string[] = [];

        if (this.isIndexStartDateInvalid()) {
            errors.push('Index From Date must be a valid date in MM/DD/YYYY format.');
        }

        this.indexingValidationErrors = errors;
        this.indexingValidated = true;
        this.updateCombinedErrors();
        return errors.length === 0;
    }

    // ─── Single combined popup actions ────────────────────────────────────────

    private updateCombinedErrors(): void {
        this.combinedValidationErrors = [
            ...this.embeddingValidationErrors,
            ...this.completionValidationErrors,
            ...this.indexingValidationErrors
        ];
        this.showValidationErrors = this.combinedValidationErrors.length > 0;
        this.cdr.detectChanges();
    }

    closeValidationErrors(): void {
        this.showValidationErrors = false;
        this.validationErrorsDocked = false;
        // Reset validated flags so red borders clear and popup won't reappear on field change
        this.embeddingValidated = false;
        this.completionValidated = false;
        this.indexingValidated = false;
        this.embeddingValidationErrors = [];
        this.completionValidationErrors = [];
        this.indexingValidationErrors = [];
        this.combinedValidationErrors = [];
        this.cdr.detectChanges();
    }

    copyValidationErrors(): void {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(this.combinedValidationErrors.join('\n')).catch(() => {});
        }
    }

    toggleValidationErrorsDock(): void {
        this.validationErrorsDocked = !this.validationErrorsDocked;
    }

    closeConnectionSuccess(): void {
        clearTimeout(this.autoCloseTimer); // Risk 3: cancel timer if user closes manually
        this.showConnectionSuccess = false;
        this.connectionSuccessMessage = '';
        this.cdr.detectChanges();
    }

    closeConnectionFailure(): void {
        clearTimeout(this.autoCloseTimer); // Risk 3: cancel timer if user closes manually
        this.showConnectionFailure = false;
        this.connectionFailureMessage = '';
        this.cdr.detectChanges();
    }

    // Schedules auto-close for whichever connection dialog is currently open.
    // Risk 3: clearTimeout before setting ensures rapid re-triggers cancel the previous timer.
    private scheduleAutoClose(): void {
        clearTimeout(this.autoCloseTimer);
        this.autoCloseTimer = setTimeout(() => {
            this.closeConnectionSuccess();
            this.closeConnectionFailure();
        }, 5000);
    }

    // ─── Embedding connection test ─────────────────────────────────────────────

    canTestEmbeddingConnection(): boolean {
        const record = this.domain.currentSelectedRecord;
        const urlFilled = !!record?.embeddingApiUrl?.trim();
        const keyFilled = !!record?.embeddingApiKey?.trim();
        return !this.domain.viewOnly && !this.testEmbeddingConnectionInProgress && urlFilled && keyFilled;
    }

    testEmbeddingConnection(): void {
        if (!this.canTestEmbeddingConnection()) {
            return;
        }

        if (!this.validateEmbeddingFields()) {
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
                    this.connectionSuccessMessage = response.message || this.lang().AI_AGENT_EMBEDDING_CONNECTION_SUCCESS || 'Embedding connection successful';
                    this.showConnectionSuccess = true;
                    this.scheduleAutoClose();
                } else {
                    this.connectionFailureMessage = response.message || this.lang().AI_AGENT_EMBEDDING_CONNECTION_FAILED || 'Embedding connection failed';
                    this.showConnectionFailure = true;
                    this.scheduleAutoClose();
                }
                this.testEmbeddingConnectionInProgress = false;
                this.cdr.detectChanges();
            },
            error: (error) => {
                this.connectionFailureMessage = this.lang().AI_AGENT_EMBEDDING_CONNECTION_FAILED || 'Embedding Connection Failed';
                this.showConnectionFailure = true;
                this.scheduleAutoClose();
                this.testEmbeddingConnectionInProgress = false;
                this.cdr.detectChanges();
            }
        });
    }

    // ─── Completion connection test ────────────────────────────────────────────

    canTestCompletionConnection(): boolean {
        const record = this.domain.currentSelectedRecord;
        const urlFilled = !!record?.completionApiUrl?.trim();
        const keyFilled = !!record?.completionApiKey?.trim();
        return !this.domain.viewOnly && !this.testCompletionConnectionInProgress && urlFilled && keyFilled;
    }

    testCompletionConnection(): void {
        if (!this.canTestCompletionConnection()) {
            return;
        }

        if (!this.validateCompletionFields()) {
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
                    this.connectionSuccessMessage = response.message || this.lang().AI_AGENT_COMPLETION_CONNECTION_SUCCESS || 'Completion connection successful';
                    this.showConnectionSuccess = true;
                    this.scheduleAutoClose();
                } else {
                    this.connectionFailureMessage = response.message || this.lang().AI_AGENT_COMPLETION_CONNECTION_FAILED || 'Completion connection failed';
                    this.showConnectionFailure = true;
                    this.scheduleAutoClose();
                }
                this.testCompletionConnectionInProgress = false;
                this.cdr.detectChanges();
            },
            error: (error) => {
                this.connectionFailureMessage = this.lang().AI_AGENT_COMPLETION_CONNECTION_FAILED || 'Completion Connection Failed';
                this.showConnectionFailure = true;
                this.scheduleAutoClose();
                this.testCompletionConnectionInProgress = false;
                this.cdr.detectChanges();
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
            'spreadsheets': 'Spreadsheets',
            'presentations': 'Presentations',
            'pdf': 'PDF',
            'images': 'Images',
            // backward-compat: old DB values
            'excel': 'Spreadsheets',
            'powerpoint': 'Presentations',
            'text': 'Word Processing'
        };
        return labels[type] || type;
    }

    isDocumentTypeSelected(type: string): boolean {
        // Legacy key map: old DB values that resolve to the same new type
        const legacyAliases: { [key: string]: string } = {
            'excel': 'spreadsheets',
            'powerpoint': 'presentations',
            'text': 'word'
        };
        const selected = this.getSelectedDocumentTypes();
        // Check direct match first, then check if any legacy alias maps to this type
        return selected.includes(type) ||
               selected.some(s => legacyAliases[s] === type);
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
