import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectionStrategy, ChangeDetectorRef, SecurityContext } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { StateParams } from "@uirouter/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { NcLineItem, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import { NcClosureService } from "./ncClosure.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { NcSerialMaster } from "src/sm_client/app/common/dataservice/domain/ncSerialMaster.model";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import lodash from "lodash";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { sortByLetter } from "src/sm_client/app/utils/tipUtils";
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { NclineClsListDTO } from "src/sm_client/app/common/dataservice/dto/nclineClsListDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { Observable, from, EMPTY, Subscription } from "rxjs";
import { switchMap, catchError, finalize } from "rxjs/operators";
import { LoggingService } from "src/sm_client/app/utils/performance/logging.service";
import { ChangeDetectionService } from "src/sm_client/app/utils/performance/change-detection.service";
import { RichTextEditorService } from "src/sm_client/app/utils/editor/rich-text-editor.service";
import { EditorUsagePattern } from "src/sm_client/app/utils/editor/rich-text-editor.types";
import { NclineCls } from "src/sm_client/app/common/dataservice/domain/nclineCls.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { NcSerialClsListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialClsListDTO.model";
import { NcSerialCls } from "src/sm_client/app/common/dataservice/domain/ncSerialCls.model";
import { GStandardClosure } from "src/sm_client/app/common/dataservice/domain/gStandardClosure.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { TIP_POPUP_IDS } from "../../common/enums-angular";
import { PopupAdditionalParamsType } from "../../tipBasicComponents/tip-popup/tip-popup.component";
import { TipSfeClockComponent } from "../../common/tipSfeClockAngular/tipSfeClock.component";


interface NcSerialClosure extends NcSerialMaster {
    serialNumber?: string;
    ncLetter?: string;
}

@Component({
    selector: 'nc-closure',
    templateUrl: './ncClosure.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcClosureComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    /** Array to track active timers for proper cleanup */
    private cleanupTimers: number[] = [];
    
    // Model property for editor content
    private standardClosureCommentsModel: string = '';
    
    // Using standardized SubSink from BaseComponentController
    // The inherited properties 'subSink' and 'componentDestroyed' are used for subscription management
    
    /**
     * Configurable debounce time for editors in milliseconds
     * Used to improve performance by reducing the frequency of updates
     */
    private readonly editorDebounceTime = 300;
    
    /**
     * Handles operation errors with consistent error handling
     * @param error The error that occurred
     */
    private handleOperationError(error: any): void {
        this.cdService.runInsideAngular(() => {
            this.loggingService.error('Operation error:', error);
            const errorMessage = error?.message || this.vari[0].UNEXPECTED_ERROR;
            this.tipSharedService.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.detectChanges();
        });
    }

    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
	@ViewChild('serialAssignGrid') serialAssignGrid: GridComponent;
    @ViewChild('loginIdGrid') loginIdGrid: GridComponent;
    @ViewChild('standardClosureGrid') standardClosureGrid: GridComponent;
    @ViewChild('traceGrid') traceGrid: GridComponent;
    @ViewChild('assignGrid') assignGrid: GridComponent;

    @ViewChild("standardClosureAttachment") standardClosureAttachment: TipAttachmentBarComponent;
    @ViewChild("standardClosureComments") standardClosureComments: DxHtmlEditorComponent;

	clsAttachSettings: TipAttachmentSettings;
	standardClosureAttachSettings: TipAttachmentSettings;
    ncDescAttachmentSettings: TipAttachmentSettings;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    isScreenViewOnly: boolean;
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }

    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
	generalView: TipQaUiElement[] = [];
	standardView: TipQaUiElement[] = [];

    standardClosureGridContainer: string = 'standardClosureGridContainer';
    serialAssignGridContainer: string = 'serialAssignGridContainer';
    traceGridContainer: string = 'traceGridContainer';
    assignGridContainer: string = 'assignGridContainer';
    loginIdContainer: string = 'loginIdContainer';
    stateName: string;
    processClick: boolean = false;
    stateParams: StateParams;
	currentLetterScope: {currentNumber?: number; letterHighest?: string; highestLine?: string; lineNumber?: number } = {"currentNumber": 0};
    serialAssignGridData: NcSerialClosure[] = [];
    serialAssignGridConfig: TipGridConfig<NcSerialClosure>;
    traceGridConfig: TipGridConfig<NcSerialClosure>;
    assignGridConfig: TipGridConfig<NcSerialClosure>;
    validationMessageFromTaskPlan: string;
    currentNumber: number;
    isFirstLoad: boolean = false;
    screenPerm: boolean;
    traceGridData: NcSerialClosure[] = [];
    assignGridData: NcSerialClosure[]  = [];
    ncLineItemOrig: NcLineItem = {};
    ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[] = [];
    ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[] = [];
    userAcceptedAllWarnings: boolean = false;
    closureTextElement: TipQaUiElement = {
        "id":         "taclosuretext",
        "isReadOnly": true,
        "dataSource": this,
        "bindValue":  "standardClosureModalValue"
    };
    dataLoading: boolean;
    isNcNonTraceable: boolean;
    origIdx: number;
    assignToTemp: string;
    doProcessToNextStatus: boolean;
    isStatusViewOnly: boolean;
    moveData: NcSerialClosure[];
    standardClosureGridData: GStandardClosure[];
    standardClosureGridConfig: TipGridConfig<GStandardClosure>;
    standardClosureModalValue: string;
	standardClsAttachTemplate: number;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    continueWithoutSaving: boolean;
    zoomElement: TipQaUiElement;
    savedDataWarningMsgs: string[][];
    headerMessage: string;
    isDoneButtonClicked: boolean;
    splittedWarningMsgs: string[];
    ClockOffCompletingSFEOP: boolean;
    
    // Using standardized SubSink from BaseComponentController
    // The inherited properties 'subSink' and 'componentDestroyed' are used for subscription management

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain,
        public nonconformanceService: NonconformanceService,
        private ncClosureService: NcClosureService,
        private cdr: ChangeDetectorRef,
        private cdService: ChangeDetectionService,
        private loggingService: LoggingService,
        private richTextEditorService: RichTextEditorService,
        private sanitizer: DomSanitizer) {
		super('ncClosure', domain, tipSharedService, notificationService, nonconformanceService);

        this.ncLineItem = {};
        this.ncLineItem.isTaskPlanEnable = false;
        this.isFromNcUIConfig = false;
        this.screenPerm = this.userData.menuAccessMap.NCtsClosure349 && this.userData.menuAccessMap.NCtsClosure349.accessType == 'E';
        this.domain.defaultContacts = [];
        this.ncData = {};
		this.ncRecord = {};
        this.ncType = {};
        this.domain.updateNcType = this.updateNcType.bind(this);
	}

    ngOnInit(): void {
        super.onInit();

		this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.siState = this.domain.getSiStateData();
        this.currentNumber = this.stateParams.currentNumber;
        this.validationMessageFromTaskPlan = this.stateParams.validationMessage;

        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
        }

        this.setIsStatusViewOnly(false);


        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.tipSharedService.uiRouter.stateService.go(this.stateName, {}, {"reload": this.stateName});
        });

        this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.tipSharedService.uiRouter.stateService.go(this.stateName, {}, {"reload": this.stateName});
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.tipSharedService.uiRouter.stateService.go(this.stateName, {}, {"reload": this.stateName});
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });

		this.subscribeToEventQueueService(this.domain, "NC_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetter();
        });

        this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveData(false, true);
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            // sending true so that locked record does not get unlocked
            this.setScreenViewOnly(true);
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        if (this.stateParams.reverse) {
            this.handleReverse();
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.tipSharedService.uiRouter.stateService.go(this.stateName, {}, {"reload": this.stateName});
        });
    }

    ngOnDestroy(): void {
        try {
            // Explicit cleanup of service subscriptions in addition to parent class cleanup
            if (this.ncClosureService && this.ncClosureService.subscriptions) {
                const subscriptionsCopy = [...this.ncClosureService.subscriptions];
                
                // Process subscriptions in reverse order (newest first) to avoid race conditions
                for (let i = subscriptionsCopy.length - 1; i >= 0; i--) {
                    const subscription = subscriptionsCopy[i];
                    if (subscription && !subscription.closed) {
                        try {
                            subscription.unsubscribe();
                        } catch (err) {
                            console.error('Error unsubscribing service subscription:', err);
                        }
                    }
                }
            }
            
            // Clean up any pending timers
            if (this.cleanupTimers.length > 0) {
                console.debug(`Cleaning up ${this.cleanupTimers.length} timers on component destruction`);
                this.cleanupTimers.forEach(timerId => {
                    clearTimeout(timerId);
                });
                this.cleanupTimers = [];
            }
        } catch (err) {
            console.error('Error during component cleanup:', err);
        } finally {
            // Call parent onDestroy which handles SubSink cleanup and sets componentDestroyed flag
            super.onDestroy();
        }
    }
    
    /**
     * Safely triggers change detection only if the component is not destroyed
     * Uses standardized componentDestroyed flag from BaseComponentController
     * @returns true if change detection was triggered, false if component was destroyed
     */
    private detectChanges(): boolean {
        return this.cdService.detectChanges(
            this.cdr, 
            this.componentDestroyed, 
            'NcClosure'
        );
    }

    ngAfterViewInit(): void {
        this.loadData();
        if (this.isFromNcUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("NCClosureId", false);
        }

		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            if (!this.componentDestroyed) {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.serialAssignGridConfig = this.getSerialAssignGridConfig();
                this.detectChanges(); // Ensure UI is updated after async operation
            }
        });
        if (this.vari) {
            this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        }
        this.setEditorConfigForStandardCls();
        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }
    }

    setLanguageFromUiConfiguration(): void {
        if (this.componentDestroyed) return;
        
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        GridHelper.updateGridColumns(this.serialAssignGrid, this.ncClosureService.getSerialAssignGridColumns(this.vari[0]));
        this.detectChanges(); // Ensure UI is updated after grid columns change
    }

    loadData(): void {
        // Run this operation optimally using the change detection service
        this.cdService.optimizedOperation(this.cdr, () => {
            // No need to check where it came from, ncList always loads current record
            this.dataLoading = true;
            this.isScreenViewOnly = false;
            this.ncData = this.domain.getNcData();
            this.ncDataCopy = lodash.cloneDeep(this.ncData);
            this.ncRecord = this.ncData.ncRecord;
            this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
            this.ncPwAdmin = this.domain.getPwAdmin();
            
            if (this.userData.restrictSupplier) {
                this.getDefaultContacts();
            }
            
            if ((this.ncRecord && this.ncRecord.ncsn) || this.isFromNcUIConfig) {
                this.activate();
            }
            
            // Use the change detection service runOutsideAngular to avoid triggering change detection
            this.cdService.runOutsideAngular(() => {
                /**
                 * Using dual cleanup pattern for timers:
                 * 1. Self-removal from tracking array when complete
                 * 2. Component destruction cleanup via ngOnDestroy
                 */
                const timerId = setTimeout(() => {
                    // Skip processing if component already destroyed
                    if (this.componentDestroyed) return;
                    
                    this.dataLoading = false;
                    // Manually trigger change detection after the timeout
                    this.detectChanges();
                    
                    // Part 1 of dual cleanup: Self-removal from tracking array
                    const index = this.cleanupTimers.indexOf(timerId);
                    if (index !== -1) {
                        this.cleanupTimers.splice(index, 1);
                    }
                }, 250);
                
                // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
                this.cleanupTimers.push(timerId);
            });
        });
    }

    activate(): void {
        // Run activate operations optimally using the change detection service
        this.cdService.optimizedOperation(this.cdr, () => {
            super.activate();
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.loadNCClosureData();
            this.checkIfTaskPlanExist();
            
            if (this.domain.failedLinkedRecMessage) {
                this.handleValidationErrors(this.domain.failedLinkedRecMessage);
                this.domain.failedLinkedRecMessage = "";
            }
    
            if (this.validationMessageFromTaskPlan != null) {
                this.warningMessage = this.getVariMessage(this.validationMessageFromTaskPlan);
                // Show dialog outside the optimized operation since it's a UI interaction
                this.cdService.runInsideAngular(() => {
                    this.tipSharedService.messageDialogBoxService.show(
                        this.validationMessageFromTaskPlan, 
                        this.enums.MESSAGE_DIALOG_BOX.OK
                    );
                }, false); // Don't trigger change detection
            }
            
            // Manually trigger change detection
            this.detectChanges();
        });
    }

    updateNcType(): void {
        this.updateCustomElementValidations();
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
		this.sortableOptionsNCDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateNcType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType.bind(this));
            }
        };
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView, this.updateNcType.bind(this));
        this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView, this.updateNcType.bind(this));
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView, this.updateNcType.bind(this));
        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        this.clsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardClosureAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.clsAttachSettings);
        this.setupAttachBars(this.standardClosureAttachSettings);
        this.setupAttachBars(this.ncDescAttachmentSettings);
    }

    checkIfTaskPlanExist(): void {
        this.ncLineItem.isTaskPlanEnable = false;
        if (!this.isFromNcUIConfig && this.ncData && ((this.ncType.activateDis == 'F' && this.ncData.nclines) || (this.ncType.activateDis == 'T' && this.ncData.nclinesD))) {
            if (this.ncType.activateDispositionManager == 'T') {
                if (this.ncLineItem) {
                    this.ncLineItem.isTaskPlanEnable = false;
                }
            } else {
                if (this.ncType.activateDis == 'F') {
                    for (let i = 0;i < this.ncData.nclines.length;i++) {
                        if (this.ncData.nclines[i].detailTaskPlanReq == 'T' && this.ncData.nclines[i].ncLetter == this.ncLineItem.ncLetter) {
                            this.ncLineItem.isTaskPlanEnable = true;
                            break;
                        }
                    }
                } else {
                    for (let i = 0;i < this.ncData.nclinesD.length;i++) {
                        if (this.ncData.nclinesD[i].detailTaskPlanReq == 'T' && (this.ncData.nclinesD[i].ncLetter == this.ncLineItem.ncLetter  && this.ncData.nclinesD[i].lineNumber == this.ncLineItem.lineNumber))  {
                            this.ncLineItem.isTaskPlanEnable = true;
                            break;
                        }
                    }
                }
            }
        }
    }

    setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], standardView: TipQaUiElement[],
			NCDrawerView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standardView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(NCDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    dataModified(): void {
        // Run this operation optimally to prevent unnecessary change detection
        this.cdService.runOutsideAngular(() => {
            if (this.ncRecord && this.ncRecord.ncsn && !this.dataLoading) {
                this.domain.isNcUpdating = true;
                this.lockNcRecord(this.ncRecord.ncsn);
                
                // Manually trigger change detection after state changes
                this.detectChanges();
            }
        });
    }

	drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncLineItem.loginid,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    defaultUiFields(): void {
        this.NCDrawerView = [
            {
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettings":      this.ncDescAttachmentSettings,
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormClosure.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC",
                "width":                   "col-xs-12 col-sm-6 col-md-6 col-lg-6",
                "stylingMode":             "filled"
            }
        ];
        this.popupView = [

        ];
        this.generalView = [
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "dataSource":      this.ncLineItem,
                "bindValue":      "letterAndLine",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "currentLetterScope",
                "dataSource":     this.currentLetterScope,
                "bindValue":      "highestLine",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "ncLineItem",
                "dataSource":              this.ncLineItem,
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISION_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "datetime",
                "showSeconds":    true,
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "dataSource":     this.ncLineItem,
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "lineQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "dataSource":     this.ncLineItem,
                "bindValue":      "lineQty",
                "drawRedBorder":  false,
                "helpdoc_key":    "QUANTITY"
            },
            {
                "id":                "physicalQty",
                "elementType":       "number",
                "displayLabelID":    "PHYSICAL_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "ncLineItem",
                "dataSource":        this.ncLineItem,
                "bindValue":         "physicalQty",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.convertToNumberAndCallDataModified.bind(this),
                "ngBlurEvent":       this.isPhysicalQtyPositive.bind(this),
                "helpdoc_key":       "PHYSICAL_QUANTITY"
            }
        ];

        this.standardView = [
            {
                "id":                      "clsCommentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLS_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "dataSource":              this.ncLineItem,
                "bindValue":               "clsCommentsText",
                "attachmentSettings":      this.clsAttachSettings,
                "attachmentSaveEvent":     this.saveClsCommentsAttachments.bind(this),
                "ngChangeEvent":           this.updateClsCommentsText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormClosure.bind(this),
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        if (this.isFromNcUIConfig && this.ncTypeSetupDomain) {
            [ ...this.generalView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNCClosureData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen(): void {
        if (!this.isFromNcUIConfig && this.ncRecord) {
            this.sortLines();
            if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            if (!listNullOrEmpty(this.ncData.nclinesCls)) {
                let currentNumber = 0;
                if (currentNumber > -1) {
                    this.ncLineItem = this.getNCLineCls(currentNumber);
                    this.currentLetterScope.currentNumber = currentNumber;
                } else {
                    if (this.domain.currentSelectedLetter) {
                        currentNumber = this.getCurrentSelectedLetterIndex();
                    }
                    this.ncLineItem = this.getNCLineCls(currentNumber);
                    this.currentLetterScope.currentNumber = currentNumber;
                }
                this.currentLetterScope.highestLine = this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].letterAndLine;
                this.currentLetterScope.lineNumber = this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].lineNumber;
                this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                this.getAllocatedBasedOnLetter();
                this.updateViews();
            } else {
                this.ncLineItem = {};
                this.currentLetterScope.highestLine = 'A1';
                this.currentLetterScope.lineNumber = 0;
            }
        }
        // this.formatDate();
        this.loadUILayoutClosure();
    }

    sortLines(): void {
        if (!isNullOrEmpty(this.ncData.nclines)) {
            this.ncData.nclines.splice(0, this.ncData.nclines.length, ...sortByLetter(this.ncData.nclines, item => item.ncLetter));
        }
        if (!isNullOrEmpty(this.ncData.nclinesD)) {
            this.ncData.nclinesD.splice(0, this.ncData.nclinesD.length, ...sortByLetter(this.ncData.nclinesD, item => item.letterAndLine));
        }
        if (!isNullOrEmpty(this.ncData.nclinesCls)) {
            this.ncData.nclinesCls.splice(0, this.ncData.nclinesCls.length, ...sortByLetter(this.ncData.nclinesCls, item => item.letterAndLine));
        }
    }

    getCurrentSelectedLetterIndex(): number {
        let index = 0;
        let letterLineList = this.ncData.nclinesCls.map(elem => elem.letterAndLine);
        if (!this.domain.currentSelectedLine) {
            this.domain.currentSelectedLine = 1;
        }
        index = letterLineList.indexOf(this.domain.currentSelectedLetter + this.domain.currentSelectedLine.toString());
        return index;
    }

    enableDisableFields(): void {
        this.isNcNonTraceable = (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F');
        this.lookUpUIElementById.get("physicalQty").isReadOnly = (!this.isNcNonTraceable || this.getIsStatusViewOnly());
        if (this.ncRecord) {
            if (this.ncPwAdmin.allowProcWcl == 'T' && this.ncRecord.ncStatus == 'WCL' && this.screenPerm) {
                this.domain.setProcessEnabled(true);
            } else {
                this.domain.setProcessEnabled(false);
            }
        }
    }

    drawAsterisks(): void {
        this.lookUpUIElementById.get("clsCommentsText").isRequired = false;
        if (this.ncType.mustEnterClosureComment == "P" || this.ncType.mustEnterClosureComment == "M") {
            this.lookUpUIElementById.get("clsCommentsText").isRequired = true;
        }
    }

    process(): void {
        // Optimize this heavy operation using the change detection service
        this.cdService.runOutsideAngular(() => {
            if(!this.isPopupComplete(this.ncType.frcCmpltClsPop, this.ncData.nclinesCls)) {
                return;
            }
            
            this.processClick = true;
            // Manually trigger change detection for UI update
            this.detectChanges();
            
            this.saveData().then(() => {
                let promise1 = this.loadCustomElementsDataForValidation(this.ncData.nclinesCls);
                Promise.all([promise1]).then(() => {
                    if(!this.isPopupComplete(this.ncType.frcCmpltClsPop, this.ncData.nclinesCls, null, this.ncType.typeClsPopup)) {
                        return;
                    }
                    
                    // Execute validation inside Angular's zone but without triggering change detection
                    this.cdService.runInsideAngular(() => {
                        this.validateNcLinesData();
                    }, false);
                });
            });
        });
    }

    validateNcLinesData(continueWithEmptyComments: boolean = false): boolean {
        this.origIdx = this.currentLetterScope.currentNumber;
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            this.currentLetterScope.currentNumber = i;
            this.ncLineItem = this.getNCLineCls(i);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);

            if (this.checkPopupId(this.ncType.typeClsPopup)
                && !this.isPopupComplete(this.ncType.frcCmpltClsPop, this.ncData.nclinesCls, null, this.ncType.typeClsPopup)
            ) {
                return false;
            }

            if (this.ncType.frcCmpltClsPop == 'T' && this.ncLineItem.popupComplete == 'F'
                && this.ncType.typeClsPopup !== 84
                && this.ncType.typeClsPopup !== TIP_POPUP_IDS.NC_CONCLUSION_POPUP
            ) {
                this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
            if (this.lookUpUIElementById.get("clsCommentsText").isRequired && isNullOrEmpty(this.ncData.nclinesCls[i].closeMtsn)) {
                if (this.ncType.mustEnterClosureComment == "P") {
                    this.lookUpUIElementById.get("clsCommentsText").drawRedBorder = true;
                    this.warningMessage = this.vari[0].CLS_COMMENTS_REQ + ": " + this.ncData.nclinesCls[i].letterAndLine;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (this.ncType.mustEnterClosureComment == "M" && !continueWithEmptyComments) {
                    this.warningMessage = this.vari[0].CLS_COMMENTS_EMPTY_WARN + ": " + this.ncData.nclinesCls[i].letterAndLine + ". ";
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.validateNcLinesData(true);
                        }
                    });
                    return false;
                }
            }
            this.validData = true;
            this.focusId = "";
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach( (element) => {
                this.isCustomElementValid(element);
            });
            this.standardView.forEach( (element) => {
                this.isCustomElementValid(element);
            });
            this.popupView.forEach( (element) => {
                this.isCustomElementValid(element);
            });
            if (!this.validData) {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.updateViews();
                return false;
            }
            /* Custom Element validation ends */
        }
        //Total physical qty must be equal to nonconforming qty
        let physicalQty = 0;
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            physicalQty = physicalQty + this.ncData.nclinesCls[i].physicalQty;
        }
        if (!this.compareDecimalEqual(physicalQty, this.ncRecord.ncQtyNc)) {
            this.warningMessage = this.vari[0].PHYSICAL_QTY_EQUALS_NC_QTY;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.currentLetterScope.currentNumber != this.origIdx) {
            this.currentLetterScope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLineCls(this.currentLetterScope.currentNumber);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        }
        this.processToNextNcStatus();
        return true;
    }

    updatePhysicalQtyForLineLetterDetails(ncLineClsList: NclineCls[]): void {
        ncLineClsList.forEach( element => {
            for( let i = 0; i < this.domain.ncData.viewLetterList.length; i++ ) {
                if(element.ncLetter == this.domain.ncData.viewLetterList[i].ncLetter && element.lineNumber == this.domain.ncData.viewLetterList[i].lineNumber) {
                    this.domain.ncData.viewLetterList[i].physicalQty = element.physicalQty;
                }
            }
        })
    }

    saveData(cleanup: boolean = false, shouldCheckAutoDisplay?: boolean): Promise<void> {
        let promise = (!cleanup) ? this.saveConfigFromNcClosure() : Promise.resolve();
        return promise.then(() => {
            let ncLineList = lodash.cloneDeep(this.ncData.nclinesCls);
            for (var i = 0; i < ncLineList.length; i++) {
                ncLineList[i].ndate = dateToFrmtDateDetailed(ncLineList[i].ndate);

                if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter && this.ncLineItem.lineNumber == ncLineList[i].lineNumber) {
                    ncLineList[i].isLetterUpdating = "T";
                }
            }
            let params: NclineClsListDTO = {
                "ncLineClsList": ncLineList,
                "ncsn":          this.ncRecord.ncsn,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId
            };

            if (cleanup) {
                super.saveAndCleanup(params, cleanup);
                return Promise.resolve();
            } else {
                this.updateMemosTextForLetter();
                if (this.isPhysicalQtyGreaterThanNcQty()) {
                    let warningMessage = this.getVariMessage("NC_CLOSURE_QTY_VALIDATION");
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.doFocus("physicalQty");
                    return Promise.resolve();
                }
                return firstValueFrom(this.ncClosureService.saveNcClosure(params)).then(data => {
                    let message = data.message;
                    if (message) {
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineClsList);
                        this.updatePhysicalQtyForLineLetterDetails(data.ncLineClsList);

                        this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                            this.ncData.nclinesCls = data.ncLineClsList;
                            this.sortLines();
                            super.ncDataWasSaved();
                            this.dataLoading = true;
                            this.domain.lineItemUpdated = true;
                            this.ncLineItem = this.getNCLineCls(this.currentLetterScope.currentNumber);
                            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                            this.checkIfTaskPlanExist();
                            this.ncLineItem.lineQty = this.getLineQtyFromNcLineD(this.ncLineItem.letterAndLine);
                            this.domain.setNcData(this.ncData);
                            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                            this.updateWithNcRecord(this.ncData.ncRecord);
                            if (!this.processClick) {
                                this.checkFromState();
                                let isAutoDisplayPopup67 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T' && this.ncRecord.ncStatus == 'WCL' && this.ncType.typeClsPopup == 67) : false;
                                if (isAutoDisplayPopup67 && this.ncLineItem.popupComplete == 'F') {
                                    this.openPopup67();
                                }
                            }
                            // Use timer with dual cleanup
                            this.cdService.runOutsideAngular(() => {
                                const timerId = setTimeout(() => {
                                    // Skip processing if component already destroyed
                                    if (this.componentDestroyed) return;
                                    
                                    this.dataLoading = false;
                                    this.detectChanges();
                                    
                                    // Part 1 of dual cleanup: Self-removal from tracking array
                                    const index = this.cleanupTimers.indexOf(timerId);
                                    if (index !== -1) {
                                        this.cleanupTimers.splice(index, 1);
                                    }
                                }, 250);
                                
                                // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
                                this.cleanupTimers.push(timerId);
                            });
                            if(shouldCheckAutoDisplay){
                                this.checkAutoDisplayPopup();
                            }
                            return this.updateViews().then(() => {});
                        });
                    }
                });
            }
        });
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyClsPop == 'T' && this.domain.ncData.ncStatus == 'WCL') ? true : false;
        if (isAutoDisplayPopup) {
           this.openPopup(this.ncType.typeClsPopup);
        }
    }



    isPhysicalQtyGreaterThanNcQty(): boolean {
        let physicalQty = 0;
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            physicalQty = physicalQty + this.ncData.nclinesCls[i].physicalQty;
        }
        //TWJ-9488 - removed changes from TWJ-8783 and changed to use parseFloat.
        //The commented out EPSILON line was part of the original code
        // physicalQty = Math.round((physicalQty + Number.EPSILON) * 100) / 100;
        if (parseFloat(physicalQty.toFixed(6)) > parseFloat(this.ncRecord.ncQtyNc.toFixed(6))) {
            return true;
        } else {
            return false;
        }
    }

    checkFromState(): void {
        if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
            this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
        }
    }

    processToNextNcStatus(): void {
        let self = this;
        this.processToNextStatus();
    }

    loginIdModalClickOk(): void {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        hideModal('#loginIdModal');
        if (this.doProcessToNextStatus) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo(this.ncRecord);
            this.domain.isNcUpdating = true;
            super.saveNcData(this.ncRecord);
        }
    }

    loginIdModalClickCancel(): void {
        this.assignToTemp = null;
        hideModal('#loginIdModal');
    }

    clickWarningYes(): void {
        this.userAcceptedAllWarnings = true;
        this.processToNextStatus();
    }

    /**
     * Process NC to next status with optimized zone handling and simplified control flow
     */
    processToNextStatus(): void {
        // Use change detection service to optimize this operation
        this.cdService.optimizedOperation(this.cdr, () => {
            const params: NcProcessToNextStatusRequestDTO = {
                "ncsn": this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "userAcceptedAllWarnings": this.userAcceptedAllWarnings,
                "alreadyCheckedPopupData": this.ncType.typeClsPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
            };
            
            // Use RxJS operators for cleaner flow control outside Angular's zone
            this.cdService.runOutsideAngular(() => {
                this.ncClosureService.processToNextNcStatus(params).pipe(
                    // Handle the main response
                    switchMap(data => {
                        // Process the initial response inside Angular (without nested zones)
                        return from(new Promise<any>(resolve => {
                            this.cdService.runInsideAngular(() => {
                                // Case 1: Handle error or warning messages
                                if (data.message && 
                                    data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED" &&
                                    data.message != "RI_MOD_LINK_CAN_NOT_BE_COMPLETED" &&
                                    !this.IsJsonString(data.message) &&
                                    data.message != "OPERATION_COMPLETED" &&
                                    data.message != "COMPLETE_LINKED_FAI_FROM_IP" &&
                                    data.message != "COMPLETE_LINKED_FAI_FROM_RI") {
                                    
                                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else if (data.messageType == "WARNING") {
                                        this.splittedWarningMsgs = data.message.split("%split%");
                                        this.showNextSplittedWarningMessage();
                                    } else {
                                        this.userAcceptedAllWarnings = false;
                                        this.warningMessage = this.getVariMessage(data.message);
                                        if (isNullOrEmpty(this.warningMessage)) {
                                            this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                                        }
                                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }
                                }
                                // Case 2: Handle success/info messages
                                else {
                                    // Show standard messages
                                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED" || 
                                        data.message == "OPERATION_COMPLETED" || 
                                        data.message == "COMPLETE_LINKED_FAI_FROM_IP" || 
                                        data.message == "COMPLETE_LINKED_FAI_FROM_RI") {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }
                                    
                                    // Handle shop floor execution special case
                                    if (data.message == "OPERATION_COMPLETED" && 
                                        this.ncRecord.modLinkFrom == "IP" && 
                                        this.stateName.includes("app.shopfloorexecution")) {
                                        this.handleShopFloorOperationCompleted();
                                    }
                                    
                                    // Process any JSON message
                                    this.domain.failedLinkedRecMessage = "";
                                    if (this.IsJsonString(data.message)) {
                                        this.domain.failedLinkedRecMessage = data.message;
                                    }
                                }
                                
                                // Continue the chain with the data 
                                this.detectChanges();
                                resolve(data);
                            });
                        }));
                    }),
                    
                    // Process NC record if needed
                    switchMap(data => {
                        if (data.ncRecord) {
                            const reqParams: NonconformanceGetRequestDTO = {
                                "ncnumber": data.ncRecord.ncnumber,
                                "loginId": this.userData.loginId,
                                "businessUnit": this.userData.businessUnit,
                                "ncsn": data.ncRecord.ncsn,
                                "siteCode": data.ncRecord.siteCode,
                                "supplierNumber": data.ncRecord.ncSupplier,
                                "securityGroups": this.userData.securityGroups
                            };
                            
                            return this.nonconformanceService.getNcRecord(reqParams);
                        }
                        return EMPTY; // No further processing needed
                    }),
                    
                    // Handle any errors in the entire flow
                    catchError(error => {
                        this.handleOperationError(error);
                        return EMPTY;
                    })
                ).subscribe({
                    next: (ncData: any) => {
                        // Only run this for the getNcRecord response
                        if (ncData && ncData.ncRecord) {
                            this.cdService.runInsideAngular(() => {
                                if (ncData.message) {
                                    this.tipSharedService.messageDialogBoxService.show(ncData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.domain.setNcData(ncData);
                                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    
                                    if (this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                    
                                    this.changeState();
                                    this.detectChanges();
                                }
                            });
                        }
                    },
                    error: error => this.handleOperationError(error)
                });
            });
        });
    }
    
    /**
     * Handle shop floor execution when operation is completed
     * Extracted from processToNextStatus for cleaner code
     */
    private handleShopFloorOperationCompleted(): void {
        // For SFE operations, handle clock management
        this.getUserPreference().then(() => {
            if (this.ClockOffCompletingSFEOP) {
                this.domain.externalDomain.offClockOffWarn = true;
                this.domain.tipSfeClockComponent.loadComponent().then(element => {
                    element.runClockOff(this.userData.loginId, this.domain.externalDomain, this.userData)
                        .then(result => {
                            this.domain.externalDomain.offClockOffWarn = false;
                            if (result.clockedOff) {
                                this.getClockState();
                            }
                        });
                });
            }
        });
    }

    changeState(): void {
        if (this.ncRecord.ncStatus == 'CLS') {
            // this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncclosure', {}, { reload: true });
            this.clearSelectedLetterAndLine();
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": false }, true );
            if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
                this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
            } else if (this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate") {
                this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate');
            }
            if (this.domain.isShopFloorNc) {
                this.tipSharedService.appDomain.dispatchEvent('UPDATE_STEP_NC_STATUS');
            }
        }
    }

    getLineQtyFromNcLineD(letterAndLine: string): number {
        let lineQty = 0;
        if (this.ncData.nclinesD) {
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].letterAndLine == letterAndLine) {
                    lineQty = this.ncData.nclinesD[i].lineQty;
                    break;
                }
            }
        } else {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                if ((this.ncData.nclines[i].ncLetter + "1") == letterAndLine) {
                    lineQty = this.ncData.nclines[i].lineQty;
                    break;
                }
            }
        }
        return lineQty;
    }

    getCurrentLineIndex(letterAndLine: string): number {
        let index = 0;
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            if (this.ncData.nclinesCls[i].letterAndLine == letterAndLine) {
                index = i;
            }
        }
        return index;
    }

    setActiveRecord(index: number): void {
        if (!isNullOrEmpty(this.ncData.nclinesCls) && index != this.currentLetterScope.currentNumber && index >= 0 && index < this.ncData.nclinesCls.length) {
            // No need to hit the server if nothing changed
            if (this.domain.isNcUpdating) {
                this.saveData().then(() => {
                    this.ncLineItem = this.getNCLineCls(index);
                    this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                    this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                    this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
                    this.getAllocatedBasedOnLetter();
                    this.checkIfTaskPlanExist();
                    this.updateViews();
                    this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                });
            } else {
                this.ncLineItem = this.getNCLineCls(index);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
                this.getAllocatedBasedOnLetter();
                this.checkIfTaskPlanExist();
                this.updateViews();
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            }
        }
    }

    clickPrevious(): void {
        this.setActiveRecord(this.currentLetterScope.currentNumber - 1);
    }

    clickNext(): void {
        this.setActiveRecord(this.currentLetterScope.currentNumber + 1);
    }

    clickFirst(): void {
        this.setActiveRecord(0);
    }

    clickLast(): void {
        if (this.ncData && this.ncData.nclinesCls) {
            this.setActiveRecord(this.ncData.nclinesCls.length - 1);
        }
    }

    clickCancel(): void {
        // let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.ncLineItem = this.ncData.nclinesCls[this.currentLetterScope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.updateViews();
    }

    getNCLineCls(index: number): NclineCls {
        this.resetMemoTextFlags();
        let result = {};
        this.currentLetterScope.currentNumber = -1;
        if (index > -1) {
            if (this.ncData.nclinesCls && this.ncData.nclinesCls.length > index) {
                this.currentLetterScope.currentNumber = index;
                result = this.ncData.nclinesCls[index];
            }
        }
        return result;
    }

    updateViews(): Promise<void> {
        this.ncLineItem.lineQty = this.getLineQtyFromNcLineD(this.ncLineItem.letterAndLine);
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        // this.formatDate();
        this.clsAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.ncDescAttachmentSettings.attachmentGrp = this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter);
        return this.loadMemoTextForLetter().then(() => {
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.standardView, this.NCDrawerView, this.popupView);
            this.updateUiElementDataSource();
        });
    }

    updateMemosTextForLetter(): void {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.closeMtsn, this.ncLineItem.clsCommentsText);
        }
    }

    loadMemoTextForLetter(): Promise<void> {
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.closeMtsn,
            "businessUnit": this.ncLineItem.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            let clMemoText = this.domain.getMemoText(descriptionMemoReqDto.mtsn);

            if (clMemoText) {
                this.ncLineItem.clsCommentsText = clMemoText;
                
                // Refresh editor content if it's initialized
                if (this.standardClosureComments) {
                    this.richTextEditorService.refreshContent(
                        this.standardClosureComments,
                        clMemoText || '',
                        { 
                            triggerChange: false,
                            componentDestroyed: this.componentDestroyed 
                        }
                    );
                }
                
                return Promise.resolve();
            } else {
                return firstValueFrom(this.ncClosureService.getMemoText(descriptionMemoReqDto))
                    .then(data => {
                        this.ncLineItem.clsCommentsText = data.text;
                        this.domain.setMemoText(descriptionMemoReqDto.mtsn, data.text);
                        
                        // Refresh editor content if it's initialized
                        if (this.standardClosureComments) {
                            this.richTextEditorService.refreshContent(
                                this.standardClosureComments,
                                data.text || '',
                                { 
                                    triggerChange: false,
                                    componentDestroyed: this.componentDestroyed 
                                }
                            );
                        }
                    });
            }
        } else {
            this.ncLineItem.clsCommentsText = "";
            
            // Clear editor content if it's initialized
            if (this.standardClosureComments) {
                this.richTextEditorService.refreshContent(
                    this.standardClosureComments,
                    '',
                    { 
                        triggerChange: false,
                        componentDestroyed: this.componentDestroyed 
                    }
                );
            }
            
            return Promise.resolve();
        }
    }

    saveClsCommentsAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClsCommentsText(): void {
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void {
        if (this.ncData.nclinesCls) {
            for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
                this.ncData.nclinesCls[i].isTextRevised = 'F';
                this.ncData.nclinesCls[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly(isStatusCanBeEdited?): void {
        this.setIsStatusViewOnly(!isStatusCanBeEdited);
        this.clsAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        this.isScreenViewOnly = true;
    }

    setIsStatusViewOnly(disabled: boolean): void {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled(!disabled);
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutClosure(): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.generalView, this.standardView, this.NCDrawerView, this.popupView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.NCDrawerView) {
                            this.NCDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.NCDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements);
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.standardView, this.NCDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (isNullOrEmpty(this.ncData.nclinesD) && !this.isFromNcUIConfig) {
                    this.setScreenViewOnly();
                    this.isFirstLoad = true;
                }
                super.setHeaderInfo(this.ncRecord);
                if (this.isFromNcUIConfig) {
                    this.setScreenViewOnly();
                } else if (!this.userData.restrictSupplier) {
                    if (this.ncRecord && this.ncRecord.ncStatus) {
                        if (!this.domain.userHasEditAccess || !this.screenPerm ||
                                !(this.ncRecord.ncStatus == 'WCL' || (this.ncRecord.ncStatus == 'CLS' && this.domain.getPwAdmin().alwEditWoRevCls == 'T')) ||
                                this.ncData.recordAlreadyLocked == true || !this.domain.relatedNcTypeAllowsEdit) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else if (this.userData.restrictSupplier) {
                    if (this.ncRecord && this.ncRecord.ncStatus) {
                        if (!this.domain.userHasEditAccess || !this.screenPerm || this.ncRecord.ncStatus != 'WCL' || this.ncData.recordAlreadyLocked == true
                                || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC || !this.domain.relatedNcTypeAllowsEdit)) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else {
                    this.setScreenViewOnly();
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly();
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                            }
                        }
                    });
                }
                if (this.isFromNcUIConfig != true) {
                    this.enableDisableFields();
                    this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                }
                if (this.getIsStatusViewOnly() && (this.domain.isNCOnHold())) {
                    this.setScreenViewOnly();
                }
                if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                    this.openPopup84(this.isScreenViewOnly, this.ncRecord, (this.ncType.frcCmpltClsPop === 'T') ? true : false, this.ncLineItem.ncLetter);
                }
                // this.updateViews();
                this.drawAsterisks();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            });
        });
    }

    openTaskPlanning(): void {
        this.saveData().then(() => {
            let params = {
                "currentLetter":    this.ncLineItem.ncLetter,
                "fromState":        this.stateName,
                "recordIsViewOnly": this.getIsStatusViewOnly(),
                "lineNumber":       this.ncLineItem.lineNumber,
                "currentNumber":    this.currentLetterScope.currentNumber
            };
            if (this.domain.isShopFloorNc) {
                this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfenonconformance.sfenctaskplan', params);
            } else {
                this.tipSharedService.uiRouter.stateService.go('app.nonconformance.nctaskplan', params);
            }
        });
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncClosureService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if (!listNullOrEmpty(data.contactList)) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView, true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView, true);

        let uiLayout = { "generalView": generalView, "standardView": standardView, "NCDrawerView": NCDrawerView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    allocatedDeallocate(): void {
        showModal("#allocateDeallocate");
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
    }

    closeAllocateDeallocate(): void {
        this.saveData();
    }

    getSerialAssignGridConfig(): TipGridConfig<NcSerialClosure> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialAssignGridContainer);
        gridConfig.columns = this.ncClosureService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData(): void {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig(): TipGridConfig<NcSerialClosure> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceGridContainer);
        gridConfig.columns = this.ncClosureService.getTraceGridColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig(): TipGridConfig<NcSerialClosure> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assignGridContainer);
        gridConfig.columns = this.ncClosureService.getAssignGridColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    setDataToGlobalVar(data: NcSerialClosure[]) {
        this.moveData = data;
    }

    moveTraceToAssign(): void {
        this.insertNcSerialCls(this.moveData);
    }

    moveAssignToTrace(): void {
        this.deleteNcSerialCls(this.moveData);
    }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[]): void {
        this.traceGridData = [];
        if (ncSerialMasterListBasedOnLetterForTrace) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++) {
                let element: NcSerialClosure = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                };
                this.traceGridData.push(element);
            }
        }
    }

    loadAllocateDeallocateAssign (ncSerialMasterListBasedOnLetterForAssign) {
        this.assignGridData = [];
        if (ncSerialMasterListBasedOnLetterForAssign) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                };
                this.assignGridData.push(element);
            }
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter(notUpdateViews: boolean = false): void {
        if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            this.ncClosureService.getAllocatedBasedOnLetterForCls(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.ncSerialMasterList || data.ncSerialMasterForUnassigned) {
                            this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            this.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                            this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                        }
                    }
                    this.updateQuantityBasedOnGrid();
                    if (!notUpdateViews) {
                        this.updateViews();
                    }
                });
        }
        this.updateViews();
    }

    insertNcSerialCls(moveData: NcSerialClosure[]): void {
        let ncSerialClsList = [];
        for (var i = 0; i < moveData.length; i++) {
            let element: NcSerialCls = {
                "ncsn":         moveData[i].ncsn,
                "ncLetter":     moveData[i].ncLetter,
                "businessUnit": moveData[i].businessUnit,
                "ncTransactSn": moveData[i].ncTransactSn,
                "quantity":     moveData[i].quantity,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            ncSerialClsList.push(element);
        }
        let params: NcSerialClsListDTO = {
            "ncSerialClsList": ncSerialClsList
        };
        this.ncClosureService.saveNcSerialClsPerLetterPerTraceability(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
                }
            });
    }

    deleteNcSerialCls(moveData: NcSerialClosure[]): void {
        let ncSerialClsList = [];
        for (var i = 0; i < moveData.length; i++) {
            let element: NcSerialCls = {
                "ncsn":         moveData[i].ncsn,
                "ncLetter":     moveData[i].ncLetter,
                "businessUnit": moveData[i].businessUnit,
                "ncTransactSn": moveData[i].ncTransactSn,
                "quantity":     moveData[i].quantity,
            };
            ncSerialClsList.push(element);
        }
        let params: NcSerialClsListDTO = {
            "ncSerialClsList": ncSerialClsList
        };
        this.ncClosureService.deleteNcSerialCls(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
                }
            });
    }

    updateQuantityBasedOnGrid(): void {
        if (!listNullOrEmpty(this.serialAssignGridData)) {
            let quantity = 0;
            for (let i = 0; i < this.serialAssignGridData.length; i++) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            this.ncLineItem.physicalQty = quantity;
            this.updateViews();
        } else if (this.serialAssignGridData && this.serialAssignGridData.length == 0 && !this.isNcNonTraceable) {
            //Set qty to 0 if user remove all assigned serial numbers
            this.ncLineItem.physicalQty = 0;
            this.updateViews();
        }
    }

    showStandardClosure(): void {
        this.standardClosureGridConfig = this.getStandardClosureGridConfig();
        this.standardClosureModalValue = '';
        this.ncClosureService.getStandardClosureData()
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                } else {
                    this.standardClosureGridData = data.standardClosure;
                }
            });
        showModal('#standardClosureSelect');
    }

    getStandardClosureGridConfig(): TipGridConfig<GStandardClosure> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardClosureGridContainer);
        gridConfig.columns = this.ncClosureService.getStandardClosureGridColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
            let keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.getStandardClosureMemoText(keys[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardClosureMemoText(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardClosureMemoText(selectedRowData: GStandardClosure): void {
        let standardClosureMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standCloseMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if (standardClosureMemoReqDto.mtsn != null && standardClosureMemoReqDto.mtsn != 0) {
            this.ncClosureService.getMemoText(standardClosureMemoReqDto)
                .subscribe(data => {
                    this.standardClosureModalValue = data.text;
                    
                    // Refresh editor content if it's initialized
                    if (this.standardClosureComments) {
                        this.richTextEditorService.refreshContent(
                            this.standardClosureComments,
                            data.text || '',
                            { 
                                triggerChange: false,
                                componentDestroyed: this.componentDestroyed 
                            }
                        );
                    }
                });
        } else {
            this.standardClosureModalValue = '';
            
            // Clear editor content if it's initialized
            if (this.standardClosureComments) {
                this.richTextEditorService.refreshContent(
                    this.standardClosureComments,
                    '',
                    { 
                        triggerChange: false,
                        componentDestroyed: this.componentDestroyed 
                    }
                );
            }
        }
        this.standardClosureAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardClosureAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardClsAttachTemplate = selectedRowData.attachmentGrpTemplate;
    }

    appendStandardClosure(): void {
        let currentText = lodash.cloneDeep(this.ncLineItem.clsCommentsText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardClosureModalValue) {
            showModal("#appendReplaceModal");
        } else if (!this.standardClosureModalValue) {
            this.actuallyAppendStandardClosure('C');
        } else {
            this.actuallyAppendStandardClosure('R');
        }
    }

    actuallyAppendStandardClosure(appendOrReplace: string): void {
        if (this.standardClosureAttachSettings.attachmentGrp || this.standardClsAttachTemplate) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardClosureAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardClosureAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardClosureAttachSettings.attachmentGrp;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardClsAttachTemplate;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.clsAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.clsAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.clsAttachSettings.attachmentGrp;

            this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO)
                .subscribe(result => {
                    this.ncLineItem.attachmentGrp = this.clsAttachSettings.attachmentGrp = result;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }
        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.clsCommentsText = (this.ncLineItem.clsCommentsText  || '') + '\n' + (this.standardClosureModalValue || '');
                break;
            case "R":
                this.ncLineItem.clsCommentsText =  (this.standardClosureModalValue || '');
                break;
            default:
                break;
        }
        this.updateClsCommentsText();
    }

    handleReverse(): void {
        let nextStatusAssignee = this.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            this.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params: ApprovalGroupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            this.ncClosureService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        this.tipSharedService.messageDialogBoxService.show(appData.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loginIdGridData = appData.loginIdList;
                        if (!listNullOrEmpty(this.loginIdGridData)) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            this.doProcessToNextStatus = false;
                            showModal('#loginIdModal');
                        } else {
                            this.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo(this.ncRecord);
                            this.domain.isNcUpdating = true;
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncClosureService.getLoginIdGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setData(e.component.getSelectedRowsData()[0]);
            } else {
                this.setData(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving = true;
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncData.nclinesCls[this.currentLetterScope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                // Use timer with dual cleanup
                this.cdService.runOutsideAngular(() => {
                    const timerId = setTimeout(() => {
                        // Skip processing if component already destroyed
                        if (this.componentDestroyed) return;
                        
                        this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                        
                        // Part 1 of dual cleanup: Self-removal from tracking array
                        const index = this.cleanupTimers.indexOf(timerId);
                        if (index !== -1) {
                            this.cleanupTimers.splice(index, 1);
                        }
                    }, 100);
                    
                    // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
                    this.cleanupTimers.push(timerId);
                });
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (transitionInfo) {

                        let goingToState = transitionInfo.goingToState;
                        if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                            return false;
                        }

                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.contWithoutSave();
                                    }
                                });
                            return false;
                        }
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("app.nonconformance") && !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))
                            || transitionInfo.goingToState.includes("app.nonconformance.nclist") || transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    if (this.clsAttachSettings.viewingDoc || this.standardClosureAttachSettings.viewingDoc) {
                        this.clsAttachSettings.viewingDoc = false;
                        this.standardClosureAttachSettings.viewingDoc = false;
                    }
                    break;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    break;
            }
        }
        return true;
    }

    openZoomMemoFormClosure: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    /**
     * Configures an editable HTML editor with optimized performance
     * @param editorComponent The HTML editor component to configure
     * @param propertyName The name of the model property to update
     * @param height The height of the editor (default: 250px)
     */
    private configureEditableEditor(
        editorComponent: DxHtmlEditorComponent,
        propertyName: string,
        height: number = 250
    ): void {
        if (!editorComponent) {
            this.loggingService.warn(`Editor component for ${propertyName} is not available`);
            return;
        }
        
        this.richTextEditorService.initializeWhenDataReady({
            editor: editorComponent,
            options: {
                usagePattern: EditorUsagePattern.COMMENTS,
                height: height,
                debounceTime: this.editorDebounceTime,
                skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                onContentReady: () => {
                    // Check if component is still alive before updating UI
                    if (this.componentDestroyed) return;
                    
                    // Mark for change detection only when content is ready
                    this.cdr.markForCheck();
                },
                onContentChanged: (content) => {
                    // Only update if content is valid and component is still alive
                    if (this.componentDestroyed) return;
                    
                    if (content !== null && content !== undefined) {
                        // Sanitize HTML content to prevent XSS attacks
                        const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                        
                        // Validate property exists before assignment
                        if (propertyName in this) {
                            this[propertyName] = sanitizedContent;
                        } else {
                            this.loggingService.warn(`Property ${propertyName} does not exist on component`);
                        }
                        
                        // Check again if component is still alive before calling dataModified
                        if (!this.componentDestroyed) {
                            this.dataModified();
                        }
                    }
                },
                initialContent: propertyName && this[propertyName] ? this[propertyName] : ''
            },
            isDataLoaded: true,
            onInitialized: () => {
                if (!this.componentDestroyed) {
                    this.cdr.markForCheck();
                }
            },
            onError: (error) => {
                this.loggingService.error(`Error initializing ${propertyName} editor`, error);
            }
        });
    }
    
    setEditorConfigForStandardCls(): void {
        // Configure standard closure comments with standardized editor
        if (this.standardClosureComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.standardClosureComments,
                options: {
                    usagePattern: EditorUsagePattern.COMMENTS,
                    height: 250,
                    debounceTime: this.editorDebounceTime,
                    skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                    onContentReady: () => {
                        // Check if component is still alive before updating UI
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    },
                    onContentChanged: (content) => {
                        // Only update if content is valid and component is still alive
                        if (this.componentDestroyed) return;
                        
                        if (content !== null && content !== undefined) {
                            // Sanitize HTML content to prevent XSS attacks
                            const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                            if (sanitizedContent) {
                                this.standardClosureCommentsModel = sanitizedContent;
                                this.dataModified();
                            }
                        }
                    },
                    initialContent: this.standardClosureCommentsModel || ''
                },
                isDataLoaded: this.ncLineItem != null,
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                },
                onError: (error) => {
                    this.loggingService.error('Error initializing standard closure editor', error);
                }
            });
        }
    }

    clickWarningYesDynamic(): void {
        var self = this;
        let index = this.savedDataWarningMsgs.findIndex((element) => {
            return element[0] == self.focusId;
        });

        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }
        this.showNextWarningMessage();
    }

    clickWarningNoDynamic(): void {
        this.focusId = "";
    }

    showNextWarningMessage(): void {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0][0];
            let ekey = this.savedDataWarningMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            this.showNcClosureWarningYesNo(true);
        } else {
            this.userAcceptedAllWarnings = true;
            this.processToNextStatus();
        }
    }

    IsJsonString(str: any): boolean {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message: string): void {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.focusId = "";
            let validData = true;
            this.savedDataWarningMsgs = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            this.headerMessage = this.ncRecord.modLinkFrom == "RI" ? this.vari[0].RECEIVER_INSPECTION_CAN_NOT_BE_CLOSED_DUE_TO_FOLLOWING_REASONS : (this.ncRecord.modLinkFrom == "IP" ? this.vari[0].INPROCESS_INSPECTION_CAN_NOT_BE_CLOSED_DUE_TO_FOLLOWING_REASONS : "");

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    validData = false;
                    ekey = errors[key][1];
                    str = this.vari[0][ekey];
                    dkey = this.domain.displayLabelID[key];
                    if (ekey == "CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS" || ekey == "CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT") {
                        errorMsg += (str.replace("%1%", key) + '\n');
                    } else {
                        errorMsg += (str.replace("%1%", this.vari[0][dkey]) + '\n');
                    }
                    if (this.focusId == "") {
                        this.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.savedDataWarningMsgs.push(pair);
                }
            });

            if (!validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.showNcClosureWarningOk(null, (this.ncRecord.modLinkFrom == "RI" && ekey == "CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT"))
                // this.showNcClosureWarningYesNo(true);
            } else {
                // If there are Warnings, user must accept them to continue
                if (!listNullOrEmpty(this.savedDataWarningMsgs)) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    isPhysicalQtyPositive(): void {
        if (this.ncData.nclinesCls[this.currentLetterScope.currentNumber].physicalQty < 0) {
            let warningMessage = this.getVariMessage("ONLY_POSITIVE_VALUES_ARE_ALLOWED");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("physicalQty");
            });
        }
    }

    getNcLineDofCurrentCls(): NcLineItem {
        let ncLineDList: any = lodash.get(this, 'domain.ncData.nclinesD', []);
        let currentClsNcLineD: any = ncLineDList.find(item => item.ncLetter == this.ncLineItem.ncLetter && item.lineNumber == this.ncLineItem.lineNumber);
        return !isNullOrUndefined(currentClsNcLineD) ? currentClsNcLineD : {};
    }

    isEligibleToInitUpdateConfigFromClosure(ncType: NcTypeExtDTO, ncLineItem: NcLineItem): boolean {
        let dispCodeList = lodash.get(this, 'domain.ncData.ncPreDispCodes', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateWcl', null) == 'T';
    }

    saveConfigFromNcClosure() {
        let promise = new Promise<void>(resolve => this.domain.updateConfigFromModalPromise = resolve);
        let ncType = this.ncType;
        let ncLineItem = this.getNcLineDofCurrentCls();
        if (this.isEligibleToInitUpdateConfigFromClosure(ncType, ncLineItem)) {
            let serialList = this.ncSerialMasterListBasedOnLetterForAssign.map(item => item.sn);
            let ncPartNumber = lodash.get(this, 'domain.ncData.ncPn');
            let subAssyPartNum = lodash.get(ncLineItem, 'dispPn');
            let subAssySerialNum = lodash.get(ncLineItem, 'dispPnSn');
            this.initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNum, subAssySerialNum);
            return promise;
        } else {
            return Promise.resolve();
        }
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesCls)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.ncData.nclinesCls.length - 1 > this.currentLetterScope.currentNumber
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesCls)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.currentLetterScope.currentNumber > 0
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
    }

	showNcClosureWarningYesNo(dynamic: boolean = false, message?: string): void {
		this.tipSharedService.messageDialogBoxService.show(message ? message : this.headerMessage + '\n' + this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                dynamic ? this.clickWarningYes() : this.clickWarningYesDynamic();
            } else if (dynamic) {
                this.clickWarningNoDynamic();
            }
        });
	}

    showNcClosureWarningOk(message?: string, processToNextStatus = false): void {
        this.tipSharedService.messageDialogBoxService.show(message ? message : this.headerMessage + '\n' + this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
        .then(response => {
            if(processToNextStatus) {
                this.processToNextStatus();
            }
        })
    }

    convertToNumberAndCallDataModified() {
        if(!isNaN(this.ncLineItem.physicalQty)) {
            this.ncLineItem.physicalQty = Number(this.ncLineItem.physicalQty);
            this.ncData.nclinesCls[this.currentLetterScope.currentNumber].physicalQty = this.ncLineItem.physicalQty;
        }
        this.dataModified();
    }

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs?.length) {
            this.warningMessage = this.splittedWarningMsgs[0];
            this.showSplittedWarningYesNo();
        } else {
            this.userAcceptedAllWarnings = true;
            this.processToNextStatus();
        }
    }

	showSplittedWarningYesNo(): void {
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
	}

    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    updateDmWhereUsedList(): void {
        let clsAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "clsCommentsText");
        if (clsAttachment) {
            clsAttachment.settings.prevAttachGrp = clsAttachment.settings.attachmentGrp;
            clsAttachment.settings.dmWhereUsedDTOList = [];
            for (let savedLine of this.ncData.nclinesCls) {
                let prevLine = this.ncDataCopy.nclinesCls?.find(row => row.nclineClsPk == savedLine.nclineClsPk);
                if (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp) {
                    let tempObjForDmWhereDTO = {
                        moduleType:     clsAttachment.settings.moduleType,
                        businessUnit:   clsAttachment.settings.businessUnit,
                        partAssetNum:   this.domain.ncData.ncPn,
                        critTaskSerial: null,
                        seqSuppNum:     this.ncRecord.ncsn.toString(),
                        attachBarName:  "Closure Comments",
                    };
                    clsAttachment.settings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                        attachmentGrp: savedLine.attachmentGrp ?? 0,
                        ...tempObjForDmWhereDTO,
                    });
                }
            };
            TipAttachmentBarComponent.updateDmWhereUsedList([clsAttachment]);
        }
    }

    // addDataSegment(): void {
    //     this.dataSegmentFindForm.loadComponent()
    //         .then(element => super.testAddDataSegment(element))
    // }

    openPopup(popupVal): void {
        if(this.ncType.typeClsPopup && this.ncType.typePurchPopup && this.ncType.purchPopupScreen !== 'D'){
            let confirmMessage = this.vari[0].SHOW_PURCHASING_POP_UP_INSTEAD_OF_CLOSURE_POP_UP;
            this.tipSharedService.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.openPopupView(this.ncType.typePurchPopup);
                }else if(response == this.enums.MESSAGE_DIALOG_BOX.NO){
                    this.openPopupView(popupVal);
                }
            });
        }else{
            if(this.ncType.typeClsPopup){
                this.openPopupView(popupVal);
            }else{
                this.openPopupView(this.ncType.typePurchPopup);
            }
        }
    }

    openPopupView(popupVal: number): void {
        if (popupVal === 67) {
            this.openPopup67();
        } else if (popupVal === 84) {
            this.openPopup84(this.isScreenViewOnly, this.ncRecord, (this.ncType.frcCmpltClsPop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let additionalParams: PopupAdditionalParamsType = {};
            let lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal) == -1 ? null : this.ncLineItem.lineNumber;
            if(popupVal == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.populateDropdownDataForNcConclusionPop(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth = "1500px";
            } else if(popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams = {"modalWidth": "1330px"};
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            }  else if (popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                this.populateDropDownDataForNcPredisp9(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_CLS_POPUP_1) {
                additionalParams = {"modalWidth": "1300px"};
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
            }
            this.openNcPopup(popupVal, !this.isPopupEditable(), this.ncRecord, this.ncType?.frcCmpltClsPop == 'T' , this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    isPopupEditable(): boolean {
        return !this.isStatusViewOnly && !this.isScreenViewOnly && !isObjectNullOrEmpty(this.ncRecord) && !isObjectNullOrEmpty(this.ncLineItem);
    }

    isPopupDetailsDisabled(): boolean {
        return !(this.ncType?.typeClsPopup ||
            (!this.ncType?.typeClsPopup && this.ncType?.typePurchPopup && this.ncType?.purchPopupScreen !== 'D'))
            || !this.ncLineItem
            || !this.ncLineItem?.ncLetter
            || this.isFromNcUIConfig
            || !this.domain.relatedNcTypeAllowsEdit;
    }

    popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
            let updatedNcLine = this.ncData.nclinesCls.find(
                (ncLine) => (
                    ncLine.ncLetter == this.domain.popupOkClickedData.letter
                    && ncLine.lineNumber == this.ncLineItem.lineNumber
                )
            );
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        }
    }

    isPopupRequired() {
        return (this.ncType?.frcCmpltClsPop == 'T' && this.ncRecord?.ncStatus == 'WCL');
    }

    getUserPreference (): Promise<any[]>{
        let params = {
            "loginId": this.userData.loginId,
        };
        return firstValueFrom(this.ncClosureService.getUserPref( params )).then( data =>{
            if ( data.ldata ) {
                let userPrefdata = JSON.parse( data.ldata );
                this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.ClockOffCompletingSFEOP = false;
            }
            return Promise.resolve([]);
        } );
    }

}
