'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef, ChangeDetectionStrategy, ChangeDetectorRef, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { NotificationService } from '../../common/notification/notification.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import NonconformanceDomain from './nonconformance.domain';
import NonconformanceService from './nonconformance.service';
import { ExtendedNonconformanceDTO, NcLineItem, NonconformanceCommonController } from './nonconformanceCommon.controller';
import lodash, { isNull } from 'lodash';
import { isNullOrUndefined, isNullOrEmpty, objectIsEmpty, isNullOrEmptyZeroAsNotNull } from '../../utils/objectUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { frmtDateToDate } from '../../utils/dateUtils';
import { NcCustomData } from '../../common/dataservice/domain/ncCustomData.model';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { SaveLabelDataRequestDTO } from '../../common/dataservice/dto/saveLabelDataRequestDTO.model';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { EmailDataType, TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { NcReportRequestDTO } from '../../common/dataservice/dto/ncReportRequestDTO.model';
import { VendorContactInfoRequestDTO } from '../../common/dataservice/dto/vendorContactInfoRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { NonconformanceGetRequestDTO } from '../../common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { OptimizedEditorService } from '../../utils/performance/editor/optimized-editor.service';
import { EditorUsagePattern } from '../../utils/performance/editor/optimized-editor.types';
import { NcReverseRequestDTO } from '../../common/dataservice/dto/ncReverseRequestDTO.model';
import { GApprGroupsToLoginRel } from '../../common/dataservice/domain/gApprGroupsToLoginRel.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TraceableElementDTO } from '../../common/dataservice/dto/traceableElementDTO.model';
import { NonconformSplitTraceRequestDTO } from '../../common/dataservice/dto/nonconformSplitTraceRequestDTO.model';
import { NonconformSplitLetterRequestDTO } from '../../common/dataservice/dto/nonconformSplitLetterRequestDTO.model';
import { NcKeyDataDTO } from '../../common/dataservice/dto/ncKeyDataDTO.model';
import Query from "devextreme/data/query"
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { AuditTrailCustomDataParams, TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { NcTypeSetupDomain } from './ncAdministration/ncTypeSetup/ncTypeSetup.domain';
import { StepOrderFindFormComponent, StepOrderFindFormEventType } from '../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { SerialAssignFindFormComponent, SerialAssignFindFormEventType } from '../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component';
import { NclineListDTO } from '../../common/dataservice/dto/nclineListDTO.model';
import { NcLineDDTO } from '../../common/dataservice/dto/ncLineDDTO.model';
import { NcPwadminExt } from '../../common/dataservice/domain/ncPwadminExt.model';
import { BaseNonconformanceDTO } from '../../common/dataservice/dto/baseNonconformanceDTO.model';
import { PurchasingDetailRequestDTO } from '../../common/dataservice/dto/purchasingDetailRequestDTO.model';
import { PurchasingDetailReceipt } from '../../common/dataservice/domain/purchasingDetailReceipt.model';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
import { NcProcessReport } from '../../common/dataservice/domain/ncProcessReport.model';
import { NcSubscriptionComponent } from './nc-subscription/nc-subscription.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { listNullOrEmpty } from '../../utils/listUtils';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { NcWorkFlowHoldStatusPromptComponent } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component";
import { ReassigneeFindFormComponent } from '../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ShopFloorExecutionDomain } from '../shopFloorExecution/shopFloorExecution.domain';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, REQUIRED_LINE_NUM_FOR_TIP_POPUP } from '../common/enums-angular';
import { NonconformanceTaskLoadRequestDTO } from '../../common/dataservice/dto/nonconformanceTaskLoadRequestDTO.model';
import { map } from 'rxjs/operators';
import { Popup5WhyComponent } from '../5WhyPopup/5WhyPopup.component';
import { copyLinkToClipboard } from '../../utils/clipboardUtils';
import { ncIdentificationState } from './ncIdentification/ncIdentification.state';
import { ClipboardLinkParamsType } from '../../utils/utilTypes';
import { priorStepOrdersIncomplete } from '../../utils/priorStepOrdersIncompleteUtils';
import { popupOkClickType, TipPopupComponent } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { BaseRequestDTO } from '../../common/dataservice/dto/baseRequestDTO.model';
import { QueryBuilderQueryType, QuerySourceType } from '../tipBasicComponents/query-builder/query-builder.types';
import { NcSerialCreateListDTO } from '../../common/dataservice/dto/ncSerialCreateListDTO.model';
import { TaskPlanDataDTO } from '../../common/dataservice/dto/taskPlanDataDTO.model';
import { NcSerialDisp } from '../../common/dataservice/domain/ncSerialDisp.model';
import { NcSQMListDTO } from '../../common/dataservice/dto/ncSQMListDTO.model';
import { NcTypeListModal, NcTypeListParams } from '../common/ncTypeListModal/ncTypeListModal.component';
import { NclineD } from '../../common/dataservice/domain/nclineD.model';
import { Ncline } from '../../common/dataservice/domain/ncline.model';
import { ResourceManagementService } from '../../utils/performance/resource-management.service';
import { ChangeDetectionService } from '../../utils/performance/change-detection.service';
import { LoggingService } from '../../utils/performance/logging.service';
import { Observable, Observer, Subscription } from 'rxjs';

class ProcessReportType implements NcReportRequestDTO {
	letters?: string[];
	reportType?: string;
    reportOption?: string;
    useEmail?: boolean;
    printRelatedAttachments?: boolean;
    showSqlQueryOnReport?: boolean;
    includePopUpInformation?: boolean;
    headerImage?: boolean;
    showSubassy?: boolean;
    includeSerials?: boolean;
    includeNonSerials?: boolean;
    onlySelectedLines?: boolean;
    customerReportable?: boolean;
    ncLabelVersion?: number;
    selectedLetters?: string[];
}
type SplitLetterDataType = {
    lineQty?: number;
    ncLetter?: string;
    disposition?: string;
    causeCode?: string;
    defectCode?: string;
    defectLocation?: string;
    onlyLetter?: string;
}

@Component({
	selector: 'nonconformance',
	templateUrl: './nonconformance.html',
	changeDetection: ChangeDetectionStrategy.OnPush
  })
export class NonconformanceComponent extends NonconformanceCommonController  implements OnInit, OnDestroy, AfterViewInit {
	
	/**
	 * Array to track timer IDs for cleanup
	 */
	private cleanupTimers: number[] = [];
	
	/**
	 * Array to track animation frame IDs for cleanup
	 * Prevents memory leaks from unprocessed animation frames when component is destroyed
	 */
	private animationFrameIds: number[] = [];
	
	// Using standardized SubSink from BaseComponentController
	// The inherited properties 'subSink' and 'componentDestroyed' are used for subscription management

	purchasingDetailGridContainer: string;
	purchasingDetailGenericName: string;
    purchasingDetailGridConfig: TipGridConfig<PurchasingDetailReceipt>;
    purchasingDetailGridHelper: GridHelper;
	ncLetterListGridContainer: string;
	ncLetterListGenericName: string;
    ncLetterListGridConfig: TipGridConfig<NcLineDDTO>;
    ncLetterListGridHelper: GridHelper;
	ncCaTypeGridContainer: string;
	ncSubscriptionGridContainer: string;
	keyDataGridContainer: string;
	forceReassignContainer: string;
	splitGridContainer: string;
	splitLetterContainer: string;
	keyDataGridConfig: TipGridConfig<NcKeyDataDTO> = null;
	keyDataGridData: NcKeyDataDTO[] = [];
	keyDataCurrentData: NcKeyDataDTO[] = [];
	keyDataOriginalData: NcKeyDataDTO[] = [];
	keyDataModified: boolean = false;
	keyDataModifiedRow: NcKeyDataDTO = null;
	keyDataSavedRow: NcKeyDataDTO = null;
	subscriptionIdentifiers: any = [];
	includePopUpInfoDisable: boolean = false;
	printRelAttachDisable: boolean = false;
	useSupEmailDisable: boolean = true;
	partNumberMRUValues: string[];
	reportTypeList: string[] = [];
	reportTypeDisable: boolean = false;
	processReport: ProcessReportType;
    ncProcessReport: NcProcessReport;
    showSqlDisable: boolean;
    doExtendChecks: boolean;
    isWorkflowManaged: boolean;
    documentReversalAskComments: boolean;
    labelType: string;
    letterLists: Map<string, number[]>;
    filterNcTypeProccessReportListBystatus: NcProcessReport[];
    documentReversalNcStatus: string;
    documentReversalCommentModel: string;
    reassignComments: string;
    forceReassignGridData: GApprGroupsToLoginRel[];
    forceReassignGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    thisContext: any;
    canSplitBySerial: boolean;
    canSplitByLot: boolean;
    canSplitByLetter: boolean;
    splitBySerial: boolean;
    splitByLot: boolean;
    splitByLetter: boolean;
    splitSelectCount: number;
    splitLabel: string;
    splitGridData: TraceableElementDTO[];
    splitGridConfig: TipGridConfig<TraceableElementDTO>;
    splitLetterConfig: TipGridConfig<SplitLetterDataType>;
    splitLetterData: SplitLetterDataType[];
    letterValues: string[];
    disabledValues: string[];
    deselecting: boolean;
    splitToSingle: string;
    isWorkflowReadOnly: boolean;
    originalNCDrawerView: TipQaUiElement[] = [];
    ncDiscDesc: string;
    ncDispInst: string;
    ncLetterListGridData: NcLineDDTO[];
    currentSelectedNcLetter: NcLineDDTO;
    ncDispInstAttachmentSettings: TipAttachmentSettings;
    ncDiscDescAttachmentSettings: TipAttachmentSettings;
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    ncTabUrlMap: Map<string, string> = new Map();
    isCreateApprovalGroup: boolean;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipEmailReportComponent) tipEmailReportComponent: TipEmailReportComponent;
    @ViewChild('forceReassignGrid') forceReassignGrid: GridComponent;
    @ViewChild('splitLetterGrid') splitLetterGrid: GridComponent;
    @ViewChild('splitGrid') splitGrid: GridComponent;
    @ViewChild('modifyKeyDataGrid') modifyKeyDataGrid: GridComponent;
    @ViewChild('purchasingDetailGrid') purchasingDetailGrid: GridComponent;
    @ViewChild('ncLetterListGrid') ncLetterListGrid: GridComponent;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    @ViewChild('ncDiscDescHtmlEditor') ncDiscDescCommentsContainer: DxHtmlEditorComponent;
    @ViewChild('ncDispInstHtmlEditor') ncDispInstContainer: DxHtmlEditorComponent;
    @ViewChild('refToMemoTextHtmlEditor') refToMemoTextContainer: DxHtmlEditorComponent;
    
    // Model properties for editor content
    documentReversalCommentsModel: string;
    ncDiscDescCommentsModel: string;
    ncDispInstModel: string;
    refToMemoTextModel: string;
    
    /**
     * Configurable debounce time for editors in milliseconds
     * Used to improve performance by reducing the frequency of updates
     */
    private readonly editorDebounceTime = 300;
    
    isWorkflowEnabled: boolean;
    workFlowStepFind: string;
    purchasingDetailsData: PurchasingDetailReceipt[];
    ncData: NonconformanceDTO;
    ncTaskPlanGridData: any;
    priorOpNotCompletedMsg: string;
    failedOpCodeList: any[];
    @ViewChild('incompleteOpModal') incompleteOpModal: ElementRef;
    incompleteOpCodeGridId: string;
    
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(StepOrderFindFormComponent) set stepOrderFindFormInit(element: StepOrderFindFormComponent) {
        this.domain.stepOrderFindForm.componentSetter(element);
    }
    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set serialAssignFindFormInit(element: SerialAssignFindFormComponent) {
        this.serialAssignFindForm.componentSetter(element);
    }
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild("partNumberFindFormParent") set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    
    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationPromptInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }
    @ViewChild(NcWorkFlowHoldStatusPromptComponent) set ncWorkFlowStatusInit(element: NcWorkFlowHoldStatusPromptComponent) {
        this.domain.ncWorkFlowStatus.componentSetter(element);
    }
    
    ncSubscriptionComponent = new LazyLoadedChildHelper<NcSubscriptionComponent>();
    @ViewChild(NcSubscriptionComponent) set ncSubscriptionComponentInit(element: NcSubscriptionComponent) {
        this.ncSubscriptionComponent.componentSetter(element);
    }
    @ViewChild(Popup5WhyComponent) set fiveWhyPopUpInit(element: Popup5WhyComponent) {
        this.domain.popup5WhyComponent.componentSetter(element);
    }
    @ViewChild(TipPopupComponent) set tipPopupInit(element: TipPopupComponent) {
        this.domain.tipPopupComponent.componentSetter(element);
    }

    ncTypeListModal = new LazyLoadedChildHelper<NcTypeListModal>();
    @ViewChild("ncTypeListModal") set ncTypeListModalInit(element: NcTypeListModal) {
        this.ncTypeListModal.componentSetter(element);
    }

    constructor(
        public domain: NonconformanceDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public ncTypeSetupDomain: NcTypeSetupDomain,
        public nonconformanceService: NonconformanceService,
        public shopfloorexecutiondomain: ShopFloorExecutionDomain,
        private cdr: ChangeDetectorRef,
        private resourceManager: ResourceManagementService,
        private cdService: ChangeDetectionService,
        private loggingService: LoggingService,
        private optimizedEditorService: OptimizedEditorService,
        private sanitizer: DomSanitizer
    ) {
		super('nonconformance', domain, tipSharedService, notificationService, nonconformanceService);

        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.updateNcTabUrls();

        this.notificationService = notificationService;
        this.purchasingDetailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_CONTAINER;
        this.purchasingDetailGenericName = GRID_CONTAINERS_GENERIC_NAMES.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME;
        this.ncLetterListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NCLETTER_LIST_CONTAINER;
        this.ncLetterListGenericName = GRID_CONTAINERS_GENERIC_NAMES.NCLETTER_LIST_GENERIC_NAME;
        this.ncCaTypeGridContainer = "ncCaTypeGridContainer";
        this.ncSubscriptionGridContainer = 'ncSubscriptionGridContainer';
        this.keyDataGridContainer = 'keyDataGridContainer';
        this.forceReassignContainer = 'forceReassignContainer';
        this.splitGridContainer = 'splitGridContainer';
        this.splitLetterContainer = 'splitLetterContainer';
        this.subscriptionIdentifiers = [];
        this.thisContext = this;
        
        this.moduleName = "NC";
        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("partNumberMRU");
        this.fiveWhyPopUpTitle = this.enums.POP_UP_5_WHY_TITLES.NC_5_WHY_POPUP_TITLE;
        this.incompleteOpCodeGridId = "incompleteOpModal";
        
        if (!this.vari) {
            this.initLanguage();
        }
        this.ncWorkflowUpdated = false;

        // Needed for NC Report
        this.reportTypeList = [];
        this.reportTypeDisable = false;
        this.processReport = {
            'reportType': '',
			letters: []
        };
        
        // Create shared namespace for event tracking to prevent duplicates in constructor
        // This prevents duplicate event handling across parent/child classes
        if (!this.domain['nonconformanceComponentEvents']) {
            this.domain['nonconformanceComponentEvents'] = {
                'UPDATE_LANG': true,
                'CUSTOM_DATE_TIME_MODIFIED': true
            };
        }
        
        // Set up managed subscription for UPDATE_LANG event
        const langEventSubscription = this.tipSharedService.appDomain.on('UPDATE_LANG');
        this.createManagedSubscription(
            langEventSubscription,
            {
                next: () => {
                    try {
                        if (this.componentDestroyed) return;
                        
                        this.cdService.runInsideAngular(() => {
                            // Conditionally trigger change detection only when needed
                            const oldLang = this.vari;
                            this.vari = this.tipSharedService.angularDataService.returnLanguage();
                            
                            // Only trigger change detection if language actually changed
                            if (oldLang !== this.vari) {
                                this.cdr.markForCheck(); // More efficient than detectChanges
                            }
                        });
                    } catch (error) {
                        this.loggingService.error('Error handling UPDATE_LANG event:', error);
                        
                        // Ensure UI is properly updated even after error
                        if (!this.componentDestroyed) {
                            this.cdService.runInsideAngular(() => {
                                this.cdr.markForCheck();
                            });
                        }
                    }
                },
                error: (error) => {
                    this.loggingService.error('Error in UPDATE_LANG event stream:', error);
                    
                    // Try to recover by marking for detection after error
                    if (!this.componentDestroyed) {
                        this.cdService.runInsideAngular(() => {
                            this.cdr.markForCheck();
                        });
                    }
                }
            },
            'UPDATE_LANG subscription'
        );
        
        // Set up managed subscription for CUSTOM_DATE_TIME_MODIFIED event
        const dateTimeModifiedSubscription = this.domain.on('CUSTOM_DATE_TIME_MODIFIED');
        this.createManagedSubscription(
            dateTimeModifiedSubscription,
            {
                next: () => {
                    try {
                        if (this.componentDestroyed) return;
                        
                        this.cdService.runInsideAngular(() => {
                            this.dataModified();
                            // Let the dataModified method decide if change detection is needed
                            // rather than automatically triggering it here
                        });
                    } catch (error) {
                        this.loggingService.error('Error handling CUSTOM_DATE_TIME_MODIFIED event:', error);
                        
                        // Ensure UI is properly updated even after error
                        if (!this.componentDestroyed) {
                            this.cdService.runInsideAngular(() => {
                                this.cdr.markForCheck();
                            });
                        }
                    }
                },
                error: (error) => {
                    this.loggingService.error('Error in CUSTOM_DATE_TIME_MODIFIED event stream:', error);
                    
                    // Try to recover by marking for detection after error
                    if (!this.componentDestroyed) {
                        this.cdService.runInsideAngular(() => {
                            this.cdr.markForCheck();
                        });
                    }
                },
                complete: () => {
                    this.loggingService.debug('CUSTOM_DATE_TIME_MODIFIED event stream completed');
                }
            },
            'CUSTOM_DATE_TIME_MODIFIED subscription'
        );
        
        // Initialize additional state from the constructor instead of ngOnInit
        // to prevent potential subscription duplication issues
        this.initModals();
        this.validateUnAuthorizedAccess('NCfrmNcProcess65');
        
        // Initialize SFE-related state
        this.domain.isShopFloorNc = this.tipSharedService.stateInfoService.getCurrentState().includes('shopfloorexecution');
        this.domain.externalCreateFlag = (!this.domain.isShopFloorNc);
        if (this.domain.isShopFloorNc) {
            this.updateNcTabUrls(true);
            this.domain.externalDomain = this.shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'NC';
                if (this.domain.externalDomain.sfeViewOnly) {
                    this.domain.userHasEditAccess = false;
                }
            }
            
            // Initialize SFE query if conditions are met
            if (this.domain.externalDomain 
                && this.getMenuAccessMatch('NCfrmNcProcess65') != 'N'
                && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
                this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            }
        } else {
            this.domain.externalDomain = null;
        }
        
        // Save previous state if valid
        if (this.getValidPrevUrls().includes(this.tipSharedService.stateInfoService.getPreviousState())) {
            this.savePreviousState();
        }
        
        // Clear process report type lists when coming from a different screen
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.shopfloorexecution.sfenonconformance")
                && !this.tipSharedService.stateInfoService.getPreviousState().includes("app.nonconformance")) {
            this.domain.clearProcessReportTypeLists();
        }
    }
    
    ngOnInit(): void {
        // All initialization and event subscription logic has been moved to the constructor
        // to prevent duplicate subscriptions and ensure proper event tracking
        // This empty method remains for backward compatibility with the Angular component lifecycle
    }
    
    ngAfterViewInit() {
        // Initialize components in phases to prevent UI flickering
        // Use NgZone.runOutsideAngular for performance during initialization
        this.cdService.runOutsideAngular(() => {
            // First, prepare the component for initialization
            this.prepareComponentInitialization();
            
            // Then schedule initialization for the next tick to prevent ExpressionChangedAfterItHasBeenCheckedError
            // Use requestAnimationFrame instead of setTimeout for smoother visual updates
            // Track the animation frame ID to prevent memory leaks
            if (!this.componentDestroyed) {
                const frameId = requestAnimationFrame(() => {
                    // Remove from tracking array when executed
                    const index = this.animationFrameIds.indexOf(frameId);
                    if (index !== -1) {
                        this.animationFrameIds.splice(index, 1);
                    }
                    
                    // Execute initialization if component is still alive
                    if (!this.componentDestroyed) {
                        this.initializeComponents();
                    }
                });
                
                // Track animation frame for cleanup
                this.animationFrameIds.push(frameId);
            }
        });
    }
    
    /**
     * Prepare the component for initialization
     * Set initial state that doesn't require DOM interaction
     */
    private prepareComponentInitialization(): void {
        // Start with degraded mode as true until successful initialization is confirmed
        this.isDegradedMode = true;
        
        // Initialize component status tracking
        Object.keys(this.componentStatus).forEach(key => {
            this.componentStatus[key] = false;
        });
        
        // Log initialization start
        this.loggingService.debug('Preparing component initialization');
    }
    
    /**
     * Initialize components in a controlled sequence with error handling
     * This approach minimizes UI flickering by batching initialization
     */
    private initializeComponents(): void {
        try {
            // Start with critical components that don't affect UI directly
            this.initializeCriticalComponents();
            
            // Then initialize UI components
            this.initializeUIComponents();
            
            // Check if all critical components initialized successfully
            const allCriticalComponentsInitialized = 
                this.componentStatus.editorConfigInitialized && 
                this.componentStatus.gridHelpersInitialized;
            
            // Only exit degraded mode if all critical components initialized successfully
            if (allCriticalComponentsInitialized) {
                this.isDegradedMode = false;
                this.loggingService.debug('All critical components initialized successfully');
            } else {
                // If any critical component failed, log which ones
                this.loggingService.warn('Some critical components failed to initialize:', 
                    Object.entries(this.componentStatus)
                        .filter(([_, status]) => status === false)
                        .map(([key, _]) => key)
                );
            }
            
            // Mark the change for the next detection cycle rather than forcing immediate detection
            // This reduces likelihood of flickering by batching UI updates
            this.cdService.runInsideAngular(() => {
                this.cdr.markForCheck();
            });
        } catch (error) {
            this.loggingService.error('Error during component initialization:', error);
            
            // Handle errors inside Angular zone
            this.cdService.runInsideAngular(() => {
                // isDegradedMode is already true from prepareComponentInitialization
                
                // Attempt recovery for critical components
                this.attemptCriticalComponentRecovery(error);
                
                this.tipSharedService.messageDialogBoxService.show(
                    'Error initializing component. Some features may be limited.',
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
                this.cdr.markForCheck(); // Less aggressive than detectChanges
            });
        }
    }
    
    /**
     * Initialize critical components first
     * These components are required for basic functionality
     */
    private initializeCriticalComponents(): void {
        // Editor config
        try {
            this.setEditorConfigDocRev();
            this.componentStatus.editorConfigInitialized = true;
        } catch (error) {
            this.loggingService.error('Error initializing editor config:', error);
            this.componentStatus.editorConfigInitialized = false;
        }
        
        // Grid helpers
        this.initializeGridHelpers();
    }
    
    /**
     * Initialize UI components after critical components
     * These components affect the visual presentation
     */
    private initializeUIComponents(): void {
        // Audit trail
        try {
            this.auditTrailComponent.loadComponent();
            this.componentStatus.auditTrailInitialized = true;
        } catch (error) {
            this.loggingService.error('Error initializing audit trail:', error);
            this.componentStatus.auditTrailInitialized = false;
        }
        
        // Popup code setup
        try {
            this.loadPopupCodeSetupData();
            this.componentStatus.popupCodeSetupInitialized = true;
        } catch (error) {
            this.loggingService.error('Error initializing popup code setup:', error);
            this.componentStatus.popupCodeSetupInitialized = false;
        }
        
        // Manufacturer list
        try {
            this.loadManufacturerList();
            this.componentStatus.manufacturerListInitialized = true;
        } catch (error) {
            this.loggingService.error('Error initializing manufacturer list:', error);
            this.componentStatus.manufacturerListInitialized = false;
        }
    }
    
    /**
     * Initialize grid helpers with error handling for each grid
     * Separating this allows for partial recovery if one grid fails
     * Updates component status for feature availability tracking
     */
    private initializeGridHelpers(): void {
        let purchasingGridInitialized = false;
        let letterListGridInitialized = false;
        
        try {
            // Comprehensive null/undefined checks for purchasingDetailGrid
            if (this.purchasingDetailGrid != null && 
                typeof this.purchasingDetailGrid !== 'undefined' && 
                typeof this.purchasingDetailGrid.getGridInstance === 'function') {
                
                const gridInstance = this.purchasingDetailGrid.getGridInstance();
                
                if (gridInstance != null && typeof gridInstance !== 'undefined') {
                    this.loggingService.debug('Initializing purchasingDetailGridHelper');
                    
                    this.purchasingDetailGridHelper = new GridHelper(
                        this.tipSharedService.angularDataService, 
                        this.purchasingDetailGridContainer, 
                        this.purchasingDetailGenericName, 
                        gridInstance
                    );
                    purchasingGridInitialized = true;
                } else {
                    this.loggingService.warn('purchasingDetailGrid.getGridInstance() returned null or undefined');
                }
            } else {
                this.loggingService.warn('purchasingDetailGrid is null, undefined, or missing getGridInstance method');
            }
        } catch (error) {
            this.loggingService.error('Error initializing purchasingDetailGridHelper:', error);
            purchasingGridInitialized = false;
        }
        
        try {
            // Comprehensive null/undefined checks for ncLetterListGrid
            if (this.ncLetterListGrid != null && 
                typeof this.ncLetterListGrid !== 'undefined' && 
                typeof this.ncLetterListGrid.getGridInstance === 'function') {
                
                const gridInstance = this.ncLetterListGrid.getGridInstance();
                
                if (gridInstance != null && typeof gridInstance !== 'undefined') {
                    this.loggingService.debug('Initializing ncLetterListGridHelper');
                    
                    this.ncLetterListGridHelper = new GridHelper(
                        this.tipSharedService.angularDataService, 
                        this.ncLetterListGridContainer, 
                        this.ncLetterListGenericName, 
                        gridInstance
                    );
                    letterListGridInitialized = true;
                } else {
                    this.loggingService.warn('ncLetterListGrid.getGridInstance() returned null or undefined');
                }
            } else {
                this.loggingService.warn('ncLetterListGrid is null, undefined, or missing getGridInstance method');
            }
        } catch (error) {
            this.loggingService.error('Error initializing ncLetterListGridHelper:', error);
            letterListGridInitialized = false;
        }
        
        // Update overall grid helpers initialization status
        // Consider grid helpers initialized if at least one grid is successfully initialized
        this.componentStatus.gridHelpersInitialized = purchasingGridInitialized || letterListGridInitialized;
        
        // Log initialization status
        this.loggingService.debug('Grid helpers initialization status:', {
            purchasingGrid: purchasingGridInitialized,
            letterListGrid: letterListGridInitialized,
            overallStatus: this.componentStatus.gridHelpersInitialized
        });
    }
    
    /**
     * Flag to track component degraded mode status
     * Used to conditionally disable features that depend on successfully initialized components
     */
    private isDegradedMode: boolean = false;
    
    /**
     * Feature names for use in isFeatureAvailable and other methods
     * Provides a single source of truth for feature identifiers
     */
    private static readonly FEATURES = {
        GRID: 'grid',
        EDITOR: 'editor',
        AUDIT_TRAIL: 'auditTrail',
        POPUP: 'popup',
        MANUFACTURER_LIST: 'manufacturerList'
    };
    
    /**
     * Mapping between feature names and component status properties
     * Used to translate between user-friendly feature names and internal status properties
     */
    private readonly featureToStatusMap = {
        [NonconformanceComponent.FEATURES.GRID]: 'gridHelpersInitialized',
        [NonconformanceComponent.FEATURES.EDITOR]: 'editorConfigInitialized',
        [NonconformanceComponent.FEATURES.AUDIT_TRAIL]: 'auditTrailInitialized',
        [NonconformanceComponent.FEATURES.POPUP]: 'popupCodeSetupInitialized',
        [NonconformanceComponent.FEATURES.MANUFACTURER_LIST]: 'manufacturerListInitialized'
    };
    
    /**
     * Flags to track specific component initialization status
     * Used for fine-grained feature availability control
     */
    private componentStatus = {
        gridHelpersInitialized: false,
        editorConfigInitialized: false,
        auditTrailInitialized: false,
        popupCodeSetupInitialized: false,
        manufacturerListInitialized: false
    };
    
    /**
     * Check if specific features are available based on component initialization status
     * @param feature The feature to check availability for
     * @returns True if the feature is available, false otherwise
     */
    public isFeatureAvailable(feature: string): boolean {
        if (!this.isDegradedMode) {
            return true; // All features available in normal mode
        }
        
        // Check if the feature exists in our mapping
        if (feature in this.featureToStatusMap) {
            // Get the corresponding status property from the mapping
            const statusProperty = this.featureToStatusMap[feature];
            // Return the boolean state of that property in componentStatus
            return this.componentStatus[statusProperty];
        }
        
        // If feature isn't recognized, log warning and return false
        this.loggingService.warn(`Unknown feature checked: ${feature}`);
        return false;
    }
    
    /**
     * Get alternative data or UI when a component is not available
     * Provides fallback mechanisms for critical functionality in degraded mode
     * @param feature The feature requiring an alternative
     * @returns Appropriate fallback data or UI element
     */
    public getFeatureAlternative(feature: string): any {
        // Early return if feature is undefined, not in degraded mode, or feature is available
        // Prevents unnecessary object creation
        if (!feature || !this.isDegradedMode || this.isFeatureAvailable(feature)) {
            return null; // No alternative needed
        }
        
        // Provide fallbacks for specific features
        switch (feature) {
            case NonconformanceComponent.FEATURES.GRID:
                // Return a simple array for data display when grid is unavailable
                return {
                    type: 'basicTable',
                    message: 'Advanced grid functionality unavailable. Using basic table view.',
                    getBasicData: () => {
                        // Return data in a format that can be displayed in a basic table
                        return (this.domain as any).getBasicData ? 
                               (this.domain as any).getBasicData() : 
                               { headers: [], rows: [] };
                    }
                };
                
            case NonconformanceComponent.FEATURES.EDITOR:
                // Return a simple textarea alternative when rich editor is unavailable
                return {
                    type: 'basicTextarea',
                    message: 'Rich text editor unavailable. Using basic text input.',
                    convertToPlainText: (htmlContent: string) => {
                        // Strip HTML tags for plain text display
                        return htmlContent ? htmlContent.replace(/<[^>]*>/g, '') : '';
                    }
                };
                
            case NonconformanceComponent.FEATURES.AUDIT_TRAIL:
                // Provide minimal audit information when full audit trail is unavailable
                return {
                    type: 'basicAuditInfo',
                    message: 'Detailed audit history unavailable. Showing basic information.',
                    getBasicAuditInfo: () => {
                        return this.domain.ncData && this.domain.ncData.ncRecord ? 
                               {
                                   createdBy: this.domain.ncData.ncRecord.createdBy,
                                   createdDate: this.domain.ncData.ncRecord.createdDate,
                                   updatedBy: this.domain.ncData.ncRecord.updatedBy,
                                   updatedDate: this.domain.ncData.ncRecord.updatedDate
                               } : {};
                    }
                };
                
            default:
                return {
                    type: 'unavailable',
                    message: `The ${feature} feature is currently unavailable.`
                };
        }
    }
    
    /**
     * Apply fallback logic for handling component failures
     * This method should be called before using components that might have failed to initialize
     * @param feature The feature to check and potentially provide alternatives for
     * @returns True if the original feature is available, false if using fallback
     */
    public applyFeatureFallback(feature: string): boolean {
        // Handle undefined feature
        if (!feature) {
            this.loggingService.error('Undefined feature requested for fallback');
            return false;
        }

        // Validate feature name against known features
        if (!Object.values(NonconformanceComponent.FEATURES).includes(feature)) {
            this.loggingService.error(`Unknown feature requested: ${feature}`);
            return false; // Unknown feature, use fallback by default
        }
        
        if (this.isFeatureAvailable(feature)) {
            return true; // Original feature is available
        }
        
        // Log the fallback usage
        this.loggingService.warn(`Using fallback for unavailable feature: ${feature}`);
        
        // Get the appropriate alternative
        const alternative = this.getFeatureAlternative(feature);
        
        // Display a notification to the user if appropriate
        if (alternative && alternative.message) {
            // Use notification service or message dialog as appropriate
            this.tipSharedService.messageDialogBoxService.show(
                alternative.message,
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
        }
        
        return false; // Using fallback
    }
    
    /**
     * Attempt recovery of critical components after initialization failure
     * @param originalError The error that triggered recovery
     */
    private attemptCriticalComponentRecovery(originalError: any): void {
        this.loggingService.warn('Attempting critical component recovery after error:', originalError);
        
        // Set degraded mode flag
        this.isDegradedMode = true;
        
        // Try to initialize editor config
        try {
            this.setEditorConfigDocRev();
            this.componentStatus.editorConfigInitialized = true;
        } catch (error) {
            this.loggingService.error('Failed to recover editor config:', error);
            this.componentStatus.editorConfigInitialized = false;
        }
        
        // Try to initialize grid helpers
        try {
            this.initializeGridHelpers();
            this.componentStatus.gridHelpersInitialized = true;
        } catch (error) {
            this.loggingService.error('Failed to recover grid helpers:', error);
            this.componentStatus.gridHelpersInitialized = false;
        }
        
        // Try to initialize audit trail
        try {
            this.auditTrailComponent.loadComponent();
            this.componentStatus.auditTrailInitialized = true;
        } catch (error) {
            this.loggingService.error('Failed to recover audit trail:', error);
            this.componentStatus.auditTrailInitialized = false;
        }
        
        // Log degraded mode status
        this.loggingService.warn('Component initialized in degraded mode. Feature availability:', this.componentStatus);
    }
    
    /**
     * Creates a managed timeout that is automatically tracked and cleaned up
     * @param callback Function to execute after delay
     * @param delay Delay in milliseconds
     * @param description Optional description for debugging
     * @returns The timer ID
     */
    protected createManagedTimeout(callback: () => void, delay: number, description?: string): number {
        return this.resourceManager.createManagedTimeout(
            callback, 
            delay, 
            this.cleanupTimers,
            this.componentDestroyed,
            description
        );
    }
    
    /**
     * Creates a managed subscription that is automatically tracked and cleaned up
     * @param observable The observable to subscribe to
     * @param observer The observer or next callback
     * @param description Optional description for debugging
     * @returns The subscription
     */
    protected createManagedSubscription<T>(
        observable: Observable<T>, 
        observer: Partial<Observer<T>> | ((value: T) => void),
        description?: string
    ): Subscription {
        let subscription: Subscription;
        
        if (typeof observer === 'function') {
            subscription = observable.subscribe(observer);
        } else {
            subscription = observable.subscribe(observer);
        }
        
        // Add to standardized SubSink for automatic cleanup
        this.subSink.add(subscription);
        
        if (description) {
            this.loggingService.debug(`Created subscription: ${description}`);
        }
        
        return subscription;
    }
    
    /**
     * Safely triggers change detection with component state protection
     * @returns True if change detection was triggered, false otherwise
     */
    protected detectChanges(): boolean {
        return this.cdService.detectChanges(
            this.cdr,
            this.componentDestroyed,
            'NonconformanceComponent'
        );
    }

    /**
     * Enhanced lifecycle hook for component destruction
     * Implements comprehensive cleanup of all resources to prevent memory leaks
     */
    ngOnDestroy(): void {
        try {
            // Clean up managed timers
            if (this.cleanupTimers && this.cleanupTimers.length > 0) {
                this.cleanupTimers.forEach(timerId => {
                    if (typeof timerId === 'number') {
                        clearTimeout(timerId);
                    }
                });
                this.cleanupTimers = [];
            }
            
            // Clean up animation frames to prevent memory leaks
            if (this.animationFrameIds && this.animationFrameIds.length > 0) {
                this.loggingService.debug(`Cleaning up ${this.animationFrameIds.length} animation frames`);
                this.animationFrameIds.forEach(frameId => {
                    if (typeof cancelAnimationFrame === 'function') {
                        try {
                            cancelAnimationFrame(frameId);
                        } catch (frameError) {
                            this.loggingService.error('Error canceling animation frame:', frameError);
                        }
                    }
                });
                this.animationFrameIds.length = 0;
            }
            
            // Clean up service-specific resources if needed
            if (this.nonconformanceService) {
                // If the service has subscriptions property, clean them up
                // Currently not needed as service subscriptions are managed elsewhere
            }
            
            // Log cleanup completion
            this.loggingService.debug('NonconformanceComponent resources cleaned up');
        } catch (error) {
            this.loggingService.error('Error in NonconformanceComponent.ngOnDestroy:', error);
        } finally {
            // Call parent cleanup to handle SubSink unsubscription and set componentDestroyed flag
            super.onDestroy();
        }
    }

	getValidPrevUrls(): string[] {
		return [ "/sfetcmanageindenturenc",  "/sfetcmanageindentureconfig", "/nontraceableresult",
			"/traceableresult", "/dmparentdocument", "/assetrepairformview",
			"/traceableelementtransactionsformview", "/sfeipinspectresult", "/ipinspectresult" ];
	}

    savePreviousState(): void {
        this.domain.previousState = this.tipSharedService.stateInfoService.getPreviousState();
    }

    initModals(): void {
        ($('#workflowModal').find('.modal-content') as any).resizable({"minWidth": 400, "handles": 'e'});
    }

    setReassignButton(): void {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncRecord &&
            this.domain.getNcData().ncRecord.ncStatus != 'VD' &&
            this.domain.getNcData().ncRecord.ncStatus != 'CLS' &&
            this.domain.relatedNcTypeAllowsEdit);
    }

    canSupEmail(): boolean {
        let res = false;
        if (this.processReport) {
            if (this.domain.pwAdmin && this.domain.pwAdmin.allowMassEmail === 'T' &&
                    this.ncProcessReport && this.ncProcessReport.ncEnableSupEmailDest === 'T' &&
                    this.processReport && this.processReport.reportOption === "selectedNc" &&
                    this.checkMultipleRecordsWithSameSupplierSelected())  {
                res = true;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return res;
    }

    checkMultipleRecordsWithSameSupplierSelected(): boolean {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        return allSelectedListRows.length >= 1 &&
            !allSelectedListRows.some(record =>
                record.ncSupplier != allSelectedListRows[0].ncSupplier
                || record.siteCode != allSelectedListRows[0].siteCode);
    }

    useSupplierEmailChanged(): void {
        if (this.processReport && this.processReport.useEmail) {
            this.printRelAttachDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.showSqlDisable = true;
            this.processReport.showSqlQueryOnReport = false;
        } else {
            this.printRelAttachDisable = this.reportTypeList.length > 0 ? false : this.printRelAttachDisable;
            this.showSqlDisable = false;
        }
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurNc',
            'includePopUpInformation': false,
            'printRelatedAttachments': false,
            'showSqlQueryOnReport':    false,
            'useEmail':                false,
            'headerImage':             true,
            'showSubassy':             true,
            'includeSerials':          true,
            'includeNonSerials':       true,
            'onlySelectedLines':       false,
            'customerReportable':      false
        };
        this.ncReportOptionChanged();
        this.processReport.letters = [];
        if (this.domain.ncData && !listNullOrEmpty(this.domain.ncData.ncline)) {
            this.processReport.letters = this.domain.ncData.ncline.map(item => item.ncLetter);
        }
        showModal('#processReport')
    }

    handlePrintLabelOption(): void {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            showModal('#ncLabel')
            if (!this.labelType) {
                this.labelType = "v1";
            }
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData(): void {
        if (!this.validateRequestData()) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].INVALID_REQUEST, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let ncDfctCSVData = this.prepParamsForCsv();
        let params: SaveLabelDataRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "ncDfctCSVData": ncDfctCSVData
        };

        this.nonconformanceService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].NC_DFCT_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv() {
        return {
            "ncnumber":       this.domain.ncData.ncRecord.ncnumber,
            "ncPn":           this.domain.ncData.ncRecord.ncPn,
            "partDesc":       this.domain.ncData.ncRecord.ncPnDesc,
            "ncPo":           this.domain.ncData.ncRecord.ncPo,
            "ncQtyNc":        this.domain.ncData.ncRecord.ncQtyNc,
            "loginid":        this.domain.ncData.ncRecord.ncWhoResp,
            "ncSummary":      this.domain.ncData.ncRecord.ncSummary,
            "ncReferenceDoc": this.domain.ncData.ncRecord.ncReferenceDoc,
        };
    }

    createCsv(): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", 
                name: 'nc/downloadCSV', 
                fields: {  
                    "data": JSON.stringify(this.prepParamsForCsv())
                }
            });
        });
    }

    async downloadReport(reportType: string): Promise<void> {
        if (this.validateRequestData()) {
            let fields = await this.prepParamsForReport();
            this.confirmDownload().then( proceed => {
                if (proceed) {
                    this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'nc/get' + reportType, fields: fields});
                }
            });
        }
    }

    confirmDownload(): Promise<boolean> {

        let ncsnList = [];
        if (this.processReport.reportOption == "selectedNc") {
            let selectedRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
            ncsnList = selectedRows.map(item => item.ncsn);
        } else if (this.processReport.reportOption == "allNcInCq") {
            ncsnList = this.domain.ncResults.map(item => item.ncsn);
        }

        if (ncsnList.length > 10) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].MAX_10_REPORT_ARE_ALLOWDED, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve(false);
        } else if (ncsnList.length >= 2) {
            return this.tipSharedService.messageDialogBoxService.show(this.vari[0].GENERATE_REPORT_WARNING, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return true;
                } else {
                    return false;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    validateRequestData(): boolean {
        let isValid = true;
        if ((!this.domain.headerInfo.ncsn && !["listOfAllNc", "allNcInCq"].includes(this.processReport.reportOption)) 
            || !this.userData.businessUnit || !this.domain?.lastQuery?.queryType) {
            isValid = false;
        }
        return isValid;
    }

    emailReport() {
        this.confirmDownload().then( async proceed => {
            if (proceed) {
                if (this.processReport.useEmail) {
                    this.getVendorContactAndSend();
                } else {
                    let emailParams = await this.prepParamsForReport();
                    this.tipEmailReportComponent.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: emailParams});
                }
            }
        });
    }

    populateLineNumReqParams (params: NcReportRequestDTO) {
        params.reqiuredLineInCaCo = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.ncType.typeCaPopup));
        params.reqiuredLineInPre = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.ncType.typePrePopup));
        params.reqiuredLineInDisp = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.ncType.typeDisPopup));
        params.reqiuredLineInCls = this.handleNullValue(this.getLineIfPopupDisplaysMultiTabs(this.domain.ncType.typeClsPopup));
    }

    handleNullValue(value) {
        return isNull(value) ? REQUIRED_LINE_NUM_FOR_TIP_POPUP.DEFAULT_VALUE : value;
    }

    async prepParamsForReport(): Promise<NcReportRequestDTO> {
        this.processReport.ncLabelVersion = this.labelType == "v2" ? 2 : 1;
        let params: NcReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        this.populateLineNumReqParams(params);
        if (this.processReport.reportOption == "selectedCurNc") {
            params.ncsnList = [];
            if (this.domain.headerInfo.ncsn) {
                params.ncsnList.push(this.domain.headerInfo.ncsn);
            }
        } else if (this.processReport.reportOption == "selectedNc") {
            let selectedRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
            params.ncsnList = selectedRows.map(item => item.ncsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.ncsn = this.domain.headerInfo.ncsn;
        } else {
            if (this.domain.lastQuery) {
                await this.loadListForNcReportDownload(this.domain.lastQuery, undefined, true);
                params.ncsnList = this.domain.ncListForDownload.map(item => item.ncsn);
            }
        }
        if(!isNullOrEmptyZeroAsNotNull(this.domain.headerInfo.ncsn)) {
            params.ncsn = this.domain.headerInfo.ncsn;
        }
        return params;
    }

    ncReportOptionChanged(): void {
        this.reportTypeList = [];
        this.processReport.reportType = '';
        this.processReport.onlySelectedLines = false;
        if (this.processReport.reportOption == "listOfAllNc") {
            this.reportTypeDisable = true;
            this.includePopUpInfoDisable = true;
            this.printRelAttachDisable = true;
        } else if (this.processReport.reportOption == "selectedCurNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "allNcInCq") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        } else if (this.processReport.reportOption == "selectedNc") {
            this.reportTypeDisable = false;
            this.includePopUpInfoDisable = false;
            this.printRelAttachDisable = false;
            this.setNcTypeToNcProcessReportType();
        }
        this.useSupplierEmailChanged();
    }

    setNcTypeToNcProcessReportType(): void {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.ncProcessTypeList == null || this.domain.ncProcessTypeList.length < 1) {
            this.nonconformanceService.getNcProcessReportTypeList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempNcProcessTypeList: NcProcessReport[] = [];
                    if (data.processReportList) {
                        tempNcProcessTypeList = data.processReportList.sort((a, b) => a.ncRptTypeOrder - b.ncRptTypeOrder);
                    }
                    this.domain.ncProcessTypeList = tempNcProcessTypeList;
                    if (this.domain.ncTypeToNcProcessReportList == null || this.domain.ncTypeToNcProcessReportList.length < 1) {
                        this.nonconformanceService.getNcTypeToNcProcessReportType(params).subscribe(data => {
                            if (data.message) {
                                let warningMessage = data.message;
                                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.ncTypeToNcProcessReportList = data.ncTypeToNcProcessReportList;
                                this.filterReportSetup();
                            }
                            let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
                            this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
                        });
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup(): void {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        let selectedNcType = [];
        if (this.processReport.reportOption == "selectedCurNc") {
            selectedNcType.push(this.domain.ncData.ncType);
        } else if (this.processReport.reportOption == "selectedNc") {
            selectedNcType = allSelectedListRows.map(item => item.ncType);
        } else {
            selectedNcType = this.domain.ncResults.map(item => item.ncType);
        }

        this.filterNcTypeProccessReportListBystatus = this.domain.ncProcessTypeList;
        for (let i = 0; i < allSelectedListRows.length; i++) {
            this.checkNcReportStyleAvailableAtStatus(allSelectedListRows[i].ncStatus);
        }

        let reportTypeRelList = this.domain.ncTypeToNcProcessReportList
            .filter(item => selectedNcType.includes(item.ncType))
            .map(item => item.ncRptType);

        this.reportTypeList = this.filterNcTypeProccessReportListBystatus.map(item => item.ncRptType);
        if (!listNullOrEmpty(reportTypeRelList)) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        }

        if (!listNullOrEmpty(this.reportTypeList)) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.ncProcessReportTypeChanged();
    }

    checkNcReportStyleAvailableAtStatus (ncStatus: string): void {
        let statusToReportMap = {
            "NEW": "allowReportNew", "SPR": "allowReportSpr", "WPD": "allowReportWpd", "WCA": "allowReportWca", "WD": "allowReportWd",
            "WA": "allowReportWa", "WCL": "allowReportWcl", "CLS": "allowReportCls", "VD": "allowReportVd"
        }
        this.filterNcTypeProccessReportListBystatus = this.filterNcTypeProccessReportListBystatus.filter(item => item[statusToReportMap[ncStatus]] === 'T');
    }

    ncProcessReportTypeChanged(): void {
        let processReportSetup = this.domain.ncProcessTypeList.find(item => item.ncRptType == this.processReport.reportType);
        this.ncProcessReport = processReportSetup ? processReportSetup : {};
        this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
        this.processReport.customerReportable = processReportSetup ? processReportSetup.dfltCustomerReportable == 'T' : false;
    }

    getVendorContactAndSend(): void {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        let params: VendorContactInfoRequestDTO = {
            "supplier":     allSelectedListRows[0].ncSupplier,
            "siteCode":     allSelectedListRows[0].siteCode,
            "contactType":  this.ncProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.nonconformanceService.getVendorContactInfoForMassEmail(params)
            .subscribe( async data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData: EmailDataType = {
                        "emailTo":      this.ncProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.ncProcessReport.ncHeaderSubject,
                        "bodyHeader":   this.ncProcessReport.ncHeaderMessage,
                        "emailFrom":    this.ncProcessReport.ncHeaderFrom
                    };
                    let emailParams = await this.prepParamsForReport();
                    this.tipEmailReportComponent.openEmailReport({emailClass: "NcReportRequestDTO", emailParams: emailParams}, emailData);
                }
            } );
    }
    
    isEditingRecord(): boolean {
        return (this.domain.isNcUpdating || this.domain.isNcCreating);
    }

    allowPrev(): boolean {
       return !this.isEditingRecord();
    }

    allowNext(): boolean {
        return !this.isEditingRecord();
    }

    allowReverse(): boolean {
        let row = this.domain.getNcData();
        if (!row || this.domain.isNCOnHold()) {
            return false;
        }
        if (this.domain.ncData && this.domain.lockedByOther) {
            return false;
        }
        if (row.ncStatus === 'NEW' || row.ncStatus === 'VD') {
            return false;
        }
        if ((this.domain.getPwAdmin().alwRvrsRvsCls !== 'T' || (this.domain.ncData && this.domain.ncData.ncTypeObject && this.domain.ncData.ncTypeObject.alwRvrsFromCls !== 'T')) && row.ncStatus === 'CLS') {
            return false;
        }
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCL' &&
            !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WA' &&
            !(this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WD' &&
            !(this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && row.ncStatus === 'WCA' &&
            !(this.checkCurrentPage('causecorrectiveaction')
                || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory') 
                || (this.domain.ncType.moveCcaToCls === 'F' && (this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals'))))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsOther === 'T' && (row.ncStatus === 'SPR' || row.ncStatus === 'WPD') &&
            !(this.checkCurrentPage('discrepancy') || this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('disposition') || this.checkCurrentPage('approvals') ||
                this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory'))) {
            return true;
        }
        if (this.domain.getPwAdmin().alwRvrsRvsCls === 'T' && row.ncStatus === 'CLS' &&
            !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
            this.domain.getNcData() && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.alwRvrsFromCls === 'T') {
            return true;
        }
        return false;
    }

    allowSubscription(): boolean {
        return !this.domain.isNCOnHold() && this.domain.headerInfo.ncSubscriptionNcsn && (this.domain.getPwAdmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwAdmin().allowSubscribeAllLogin === 'T');
    }

    allowModifyKeyData(): boolean {
        return !this.domain.isNCOnHold() && this.domain.headerInfo.keyDataNcsn && this.domain.getPwAdmin().allowEditKeyData === 'T' && this.domain.ncData && this.domain.ncData.seralized && !this.domain.lockedByOther;
    }

    allowPrintLabel(): boolean {
        return (
            !this.domain.isNCOnHold() &&
            this.domain.headerInfo.keyDataNcsn &&
            this.domain.getNcData() &&
            this.domain.getNcData().ncTypeObject &&
            (this.domain.getNcData().ncTypeObject.printLabels === 'T')
        );
    }

    allowPrintReport(): boolean {
        return (
            this.domain.getPwAdmin() &&
            (this.domain.getPwAdmin().alwProcessRptPrint == 'T')
        );
    }
    
    checkCurrentPage(pageName: string): boolean {
        return this.tipSharedService.stateInfoService.getCurrentState().indexOf(pageName) != -1;
    }

    canDelete(): boolean {
        return false;
    }

    canCreate(): boolean {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowNcCreation to "true"
        let allowNcCreation = false;
        if (this.domain.isShopFloorNc) {
            allowNcCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        } else {
            allowNcCreation = true;
        }
        return (this.domain.userHasEditAccess && this.domain.getPwAdmin().allowDocumentCreation == 'T' && !this.isEditingRecord()
                    && this.domain.externalCreateFlag && allowNcCreation);
    }

    saveOrCancelData(): boolean {
        return this.isEditingRecord();
    }

    cancelChanges(): void {
        // Display confirmation message if there are unsaved changes
        if (this.isEditingRecord() && this.domain.isNcCreating) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.processCancelChanges(true);
                }
            });
        } else {
            this.processCancelChanges();
        }
    }
    
    processCancelChanges(isNewRecord?: boolean): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
			this.domain.isNcUpdating = false;
			this.domain.isNcCreating = false;
			this.domain.isNcCreateInit = false;
			this.dmWhereUsedDataChanged = false;
			this.domain.dispositionManagerDispositionChanged = false;

            if(!isNewRecord) {
                this.setRecord(this.domain.ncData);
            }

            if (this.domain.ncData && this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncsn) {
                this.unlockNc(this.domain.ncData.ncsn);
            }
            this.clearSelectedLetterAndLine();
            
            if(isNewRecord) {
                if(this.domain.childNcNotSaved) {
                    this.processNcToNxtState();
                } else {
                    this.navigateToPage('nclist');
                }
            }
        });
        this.domain.dispatchEvent("CANCEL_DATA_ACTION_HISTORY");
    }

    navigateNcRecord(data): void {
        this.selectNcGridRow(data)
    }

    selectNcGridRow(data): void {
        if (data.index > -1) {
            this.unlockNc(this.domain.ncData.ncsn);
            this.domain.currentNcRecordIndex = data.index;
            this.clearSelectedLetterAndLine();
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
        }
    }

    saveData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent("NC_RECORD_SAVE");
        });
    }

    process(): void {
        this.ncRecord = this.domain.ncData.ncRecord;
        if(this.ncRecord && this.ncRecord.ncsn){
            this.getNcTaskPlanGridDataAndValidate();
        }else{
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent("NC_RECORD_PROCESS");
            });
        }
    }

    childNcCreationDone() {
        this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState);
    }

    setRecord(record): void {
        if (record) {
            this.domain.setSelectedListRow(record);
            this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();

            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           record.ncsn,
                "ncnumber":       record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   record.isNcViewOnly
            };

        this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                        this.domain.ncTypeObject = data.ncTypeObject;
                        this.setHeaderInfo(data.ncRecord);
                        this.clearSelectedLetterAndLine();
                        this.domain.dispatchEvent("NC_RECORD_CHANGED");
                        this.splitByChoices();
                        this.letterLists = null;
                    }
                });
        }
    }

    createNc(): void {
        if (this.domain.isShopFloorNc) {
            this.checkClockOnAndPriorOperations();
        } else {
            this.showNcTypeListModal();
        }
    }

    targetNcStatusForPage(): string {
        if (this.checkCurrentPage('identification')) {
            return 'NEW';
        } else if (this.checkCurrentPage('discrepancy')) {
            if (this.domain.ncType.activatePre == 'T') {
                return 'WPD';
            } else {
                return 'NEW';
            }
        } else if (this.checkCurrentPage('causecorrectiveaction')) {
            return 'WCA';
        } else if (this.checkCurrentPage('disposition')) {
            return 'WD';
        } else if (this.checkCurrentPage('approvals')) {
            return 'WA';
        } else if (this.checkCurrentPage('closure')) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseNc(confirmWorkflowUpdate: boolean): void {
        if (this.isEditingRecord()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.documentReversalNcStatus = this.targetNcStatusForPage();

        this.isWorkflowManaged = !listNullOrEmpty(this.domain.ncData.serialMaster) &&
                    (!isNullOrEmpty(this.domain.ncData.holdOperationCode) || !isNullOrEmpty(this.domain.ncData.reworkOperationCode));

        if (this.domain.isShopFloorNc && !confirmWorkflowUpdate && this.isWorkflowManaged && this.documentReversalNcStatus == 'NEW') {
            let message = this.getVariMessage("NC_WORKFLOW_WILL_BE_CLEARED");
            message = message.replace('%1%', this.domain.ncData.ncnumber);
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseNc(true);
                }
            });
        } else {
            if (this.documentReversalNcStatus) {
                this.documentReversalCommentModel = "";
                this.documentReversalAskComments = this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T';
                showModal('#ncDocumentReversalMess');
            }
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk(): void {
        let comments = this.documentReversalCommentModel;
        let test = false;
        if (this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.rvrsCmntPrmpt === 'T') {
            if (this.domain.getNcData().ncTypeObject.forceReverseComment === 'T' && comments.trim() === '') {
                showModal('#ncDocumentReversalOk');
                return;
            } else {
                test = true;
                hideModal('#ncDocumentReversalMess');
            }
        } else {
            test = true;
            hideModal('#ncDocumentReversalMess');
        }
        if(test) this.doReverseNc(comments); 
    }

    documentReversalClickCancel() {
        if(this.isEditingRecord()) {
            this.documentReversalCommentModel = "";
            this.domain.isNcUpdating = false;
        }
    }

    ncDocumentReversalOkClickOk() {
        hideModal('#ncDocumentReversalOk');
    }
    
    doReverseNc(comments: string, forceReassignLogin?: string, approvalGroup?: string, newWhoResp?: string): void {
        let documentReversalNcStatus = this.targetNcStatusForPage();
        if (documentReversalNcStatus) {
            let selectedListRow = this.domain.getSelectedListRow();
            let ncType = this.domain.getNcType();
            let params: NcReverseRequestDTO = {
                "ncsn":         this.domain.getNcData().ncsn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newNcStatus":  documentReversalNcStatus,
                "comments":     comments,
                "enableApprovalByLocateCode": ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 selectedListRow.ncLocation,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "ncWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup": approvalGroup || newWhoResp ? true : false,
            };
        
            if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                params = {
                    ...params,
                    "clearNcWorkflow": true,
                    "operationCode":   this.domain.sfeOperation.woOperationStepRecord.operationCode,
                    "stepOrder":       this.domain.sfeOperation.woOperationStepRecord.stepOrder,
                    "stepOrderSub":    this.domain.sfeOperation.woOperationStepRecord.stepOrderSub
                };
            }
            params.forceReassignTo = forceReassignLogin;
            this.nonconformanceService.reverseNc(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.loginIdList != null && data.loginIdList.length > 1) {
                    this.reassignComments = comments;
                    this.forceReassignGridData = data.loginIdList;
                    this.forceReassignGridConfig = this.getForceReassignGridConfig();
                    showModal('#forceReassignModal');
                } else {
                    if (data.createApprovalGroup) {
                        this.isCreateApprovalGroup = data.createApprovalGroup;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
                    } else {
                        let params1: NonconformanceGetRequestDTO = {
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           this.domain.headerInfo.ncsn,
                            "securityGroups": this.userData.securityGroups,
                        };
                        this.nonconformanceService.getNcRecord(params1).subscribe(record => {
                            if (record.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(record.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.clearSelectedLetterAndLine();
                                this.domain.setNcData(record);
                                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                let ncData = this.domain.getNcData();
                                this.setHeaderInfo( this.domain.getNcData().ncRecord);
                                this.updateWithNcRecord(ncData.ncRecord);
                                this.domain.isNcUpdating = false;
                                this.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()})
                                this.domain.setProcessEnabled(true);
                                if (this.isWorkflowManaged && this.domain.isShopFloorNc && documentReversalNcStatus == 'NEW') {
                                    this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                                }
                            }
                        });
                        selectedListRow.ncStatus = documentReversalNcStatus;
                        this.domain.headerInfo.ncStatus = documentReversalNcStatus;

                    }
                    
                }
            });
        }
    }

    getForceReassignGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.forceReassignContainer);
        gridConfig.columns = this.nonconformanceService.getForceReassignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes([0]);
            } else {
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    forceReassignClickCancel(): void {
        hideModal('#forceReassignModal');
    }

    forceReassignClickOk(): void {
        let dataGrid = this.forceReassignGrid?.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if (selectedRow && selectedRow != null && selectedRow.loginid && selectedRow.loginid != null) {
            hideModal('#forceReassignModal');
            this.doReverseNc(this.reassignComments, selectedRow.loginid);
        }
    }

    checkClockOn(): void {
        this.doExtendChecks = true;
        this.domain.tipSfeClockComponent.loadComponent().then(element => {
            element.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData, false).then(result => {
                if (result.clockedOn) {
                    this.getClockState();
                }
                this.ncTypeSelectCreate();
            });
        });
    }

    /**
     * Configures an editable HTML editor with optimized performance
     * @param editorComponent The HTML editor component to configure
     * @param propertyName The name of the model property to update
     * @param height The height of the editor (default: 450px)
     */
    private configureEditableEditor(
        editorComponent: DxHtmlEditorComponent,
        propertyName: string,
        height: number = 450
    ): void {
        if (!editorComponent) {
            this.loggingService.warn(`Editor component for ${propertyName} is not available`);
            return;
        }
        
        this.optimizedEditorService.configureEditor(editorComponent, {
            usagePattern: EditorUsagePattern.COMMENTS,
            height: height,
            debounceTime: this.editorDebounceTime,
            onContentReady: () => {
                try {
                    // Check if component is still alive before any operations
                    if (this.componentDestroyed) return;
                    
                    const quillInstance = editorComponent.instance.getQuillInstance();
                    if (quillInstance) {
                        // Apply font handling to maintain style consistency
                        removeFontOnPasteFromHtml(quillInstance);
                    }
                    
                    // Mark for change detection only when content is ready
                    this.cdr.markForCheck();
                } catch (err) {
                    this.loggingService.warn('Error accessing Quill instance:', err);
                }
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
                        
                        // Set flag to indicate content has changed
                        if (!this.componentDestroyed) {
                            this.domain.isNcUpdating = true;
                        }
                    } else {
                        this.loggingService.warn(`Property ${propertyName} does not exist on component`);
                    }
                }
            }
        });
    }
    
    setEditorConfigDocRev(): void {
        // Use the optimized editor helper method for all editors
        this.configureEditableEditor(
            this.documentReversalCommentsContainer,
            'documentReversalCommentsModel'
        );
        
        // Configure additional editors if they're available
        if (this.ncDiscDescCommentsContainer) {
            this.configureEditableEditor(
                this.ncDiscDescCommentsContainer,
                'ncDiscDescCommentsModel'
            );
        }
        
        if (this.ncDispInstContainer) {
            this.configureEditableEditor(
                this.ncDispInstContainer,
                'ncDispInstModel'
            );
        }
        
        if (this.refToMemoTextContainer) {
            this.configureEditableEditor(
                this.refToMemoTextContainer,
                'refToMemoTextModel'
            );
        }
    }

    isProcessEnabled(): boolean {
        if (this.domain.isNcUpdating || this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled(): boolean {
        if (this.isShopFloorNcViewOnly()) {
            return false;
        }
        return this.domain.getReassignEnabled();
    }

    isPurchasingDetailEnabled(): boolean {
        return this.domain.getNcData() && this.domain.getNcData().ncStatus && this.domain.getPwAdmin() && this.domain.getPwAdmin().allowViewPurchDetailsBtn == 'T' && !isNullOrUndefined(this.domain.getNcData().ncRecord?.ncRecNum) && !isNullOrEmpty(this.domain.getNcData().ncRecord?.ncRecNum);
    }

    reassignNcPrompt(): void {
        this.ncRecord = this.domain.getNcData().ncRecord;
        this.ncType = this.domain.getNcType();
        if (!isNullOrEmpty(this.ncRecord.ncsn)) {
            this.getDefaultContacts().then(() => {
                this.lockNc(this.domain.ncData.ncsn).then(data => {
                    if (this.domain.lockedNcsn == this.ncRecord.ncsn) {
                        this.reassignmentSupplier = this.ncRecord.ncSupplier;
                        this.reassignmentSiteCode = this.ncRecord.siteCode;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, true, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC",
                            parentType: this.ncType,
                            showCCLoginFld: this.domain.getPwAdmin().allowReassignEmailCc == 'T',
                            supplierRestObj
                        }
    
                        this.reassignFindForm.loadComponent()
                            .then(element => {
                                element.openReassignModal(false, supplierRestObj);
                            })
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_NC_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isSplitEnabled(): boolean {
        let result = false;
        let pwa = this.domain.getPwAdmin();

        if (pwa && (pwa.allowSplitNcFromCreate == 'T' || pwa.allowSplitNcFromDisp == 'T') &&
                this.domain.ncData && this.domain.ncData.ncStatus) {
            switch (this.domain.ncData.ncStatus) {
                case 'WD':
                case 'WA':
                case 'WCA':
                    result = (pwa.allowSplitNcFromDisp == 'T' ? true : false);
                    break;
                case 'NEW':
                case 'SPR':
                case 'WPD':
                    result = (pwa.allowSplitNcFromCreate == 'T' ? true : false);
                    break;
                default:
                    result = false;
                    break;
            }
            if (result) {
                let nc = this.domain.getNcData();
                if (this.domain.lockedByOther) {
                    result = false;
                } else if (nc && nc.ncsn == this.domain.ncData.ncsn) {
                    //multiple work orders?
                    if (nc.workOrderList && nc.workOrderList.length > 1) {
                        result = false;
                    }
                    //multiple receivers?
                    if (result && nc.receiverList && nc.receiverList.length > 1) {
                        result = false;
                    }
                    if (result) {
                        this.splitByChoices();
                        if (!this.canSplitBySerial && !this.canSplitByLot && !this.canSplitByLetter) {
                            result = false;
                        }
                    }
                    //Mod linked NC
                    // if (result && !this.canSplitByLetter && nc.modLinkSn) {
                    //     result = false;
                    // }
                } else {
                    result = false;
                }
            }
        }
        return result;
    }

    splitByChoices(): void {
        // what should be enabled?
        this.canSplitBySerial = false;
        this.canSplitByLot = false;
        this.canSplitByLetter = false;
        let nc = this.domain.getNcData();
        if (nc && nc.nclines && (nc.nclines.length > 1 || (nc.nclinesD && nc.nclinesD.length > 1))
            && (!nc.serialMaster || nc.serialMaster.length == 0) && (!nc.nclinesCls || nc.nclinesCls.length == 0)) {
            this.canSplitByLetter = true;
        }
        if (nc && nc.serialMaster && nc.serialMaster.length > 1) {
            if (nc.serialMaster[0].serialNumber) {
                this.canSplitBySerial = true;
            } else {
                this.canSplitByLot = true;
            }
        }
    }

    splitNcPrompt(): void {
        this.lockNc(this.domain.ncData.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                // starting values
                this.splitBySerial = false;
                this.splitByLot = false;
                this.splitByLetter = false;

                showModal("#splitTypeChoice");
            }
        });
    }

    ncSplitTypeCancel(): void {
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    splitChange(type: string): void {
        switch (type) {
            case "serial":
                if (this.splitBySerial) {
                    this.splitByLot = false;
                    this.splitByLetter = false;
                }
                break;
            case "lot":
                if (this.splitByLot) {
                    this.splitBySerial = false;
                    this.splitByLetter = false;
                }
                break;
            case "letter":
                if (this.splitByLetter) {
                    this.splitBySerial = false;
                    this.splitByLot = false;
                }
                break;
            default:
                break;
        }
    }

    ncSplitTypeClickOK(): void {
        hideModal("#splitTypeChoice");
        if (this.splitBySerial) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_SERIAL_TO_SPLIT;
            this.splitGridData = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid?.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLot) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_TRACEABLE_TO_SPLIT;
            this.splitGridData = lodash.cloneDeep(this.domain.getNcData().serialMaster);
            if (!this.splitGridConfig) {
                this.splitGridConfig = this.getTraceableSplitGridConfig(false);
            } else {
                let datagrid = this.splitGrid?.getGridInstance();
                datagrid.clearSelection();
            }
            showModal("#splitTraceChoose");
        } else if (this.splitByLetter) {
            // prep and open serial/lot split
            this.splitSelectCount = 0;
            this.splitLabel = this.vari[0].SELECT_LETTERS_TO_SPLIT;
            this.splitLetterData = this.prepareSplitLetterList();
            if (!this.splitLetterConfig) {
                this.splitLetterConfig = this.getTraceableSplitGridConfig(true);
            } else {
                let datagrid = this.splitLetterGrid?.getGridInstance();
                datagrid.clearSelection();
            }
            this.letterValues = [];
            for (let i = 0; i < this.splitLetterData.length; i++) {
                let line = this.splitLetterData[i];
                this.letterValues.push(line.ncLetter);
            }
            this.disabledValues = this.letterValues.length > 1 ? this.letterValues.slice(0, this.letterValues.length - 1) : this.letterValues;
            showModal("#splitLetterChoose");
        }
    }

    getTraceableSplitGridConfig(splitLetter: boolean): TipGridConfig<SplitLetterDataType|TraceableElementDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(splitLetter ? this.splitLetterContainer : this.splitGridContainer);
        gridConfig.columns = splitLetter ? this.letterSplitColumns() : this.traceableSplitColumns();
        gridConfig.allowColumnReordering = false;
        gridConfig.export = {
            "enabled":                 false
        },
        gridConfig.grouping = null,
        gridConfig.groupPanel =  {
            "visible": false
        },
        gridConfig.filterRow = {
            "visible": false
        },
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.selection = {
            "mode": "multiple",
            "allowSelectAll": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.height = 350;
        if (splitLetter) {
            gridConfig.onEditorPreparing = (e) => {
                if (e.parentType === 'dataRow' && this.disabledValues.indexOf(e.row.data.ncLetter) > -1) {
                    e.editorOptions.disabled = true;
                }
            };
            gridConfig.onSelectionChanged = (e) => {
                if (!listNullOrEmpty(e.currentSelectedRowKeys) && this.disabledValues.indexOf(e.currentSelectedRowKeys[0].ncLetter) > -1) {
                    let disabledKeys = e.selectedRowKeys.filter(i => this.disabledValues.indexOf(i.ncLetter) > -1);
                    if (!listNullOrEmpty(disabledKeys)) {
                        this.deselecting = true;
                        e.component.deselectRows(disabledKeys);
                    }
                } else {
                    this.splitSelectCount = e.selectedRowsData.length;
                    if (!listNullOrEmpty(e.currentSelectedRowKeys)) {
                        this.updateDisabled(e.currentSelectedRowKeys[0].ncLetter, true);
                    } else if (!this.deselecting) {
                        this.updateDisabled(e.currentDeselectedRowKeys[0].ncLetter, false);
                    } else {
                        this.deselecting = false;
                    }
                    let disabledKeys = e.selectedRowKeys.filter(i => this.disabledValues.indexOf(i.ncLetter) > -1);
                    if (!listNullOrEmpty(disabledKeys)) {
                        this.deselecting = true;
                        e.component.deselectRows(disabledKeys);
                    }
                    e.component.repaint();
                }

            };
        } else {
            gridConfig.onSelectionChanged = (e) => {
                this.splitSelectCount = e.selectedRowsData.length;
            };
        }
        return gridConfig;
    }

    traceableSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   this.vari[0].QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   this.vari[0].SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   this.vari[0].LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   this.vari[0].DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   this.vari[0].HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   this.vari[0].TRACE_CODE
            }
        ];
        return columns;
    }

    letterSplitColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   this.vari[0].QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.vari[0].LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption":   this.vari[0].DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   this.vari[0].CAUSE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.vari[0].DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.vari[0].DEFECT_LOCATION
            }
        ];
        return columns;
    }

    prepareSplitLetterList(): SplitLetterDataType[] {
        let response = [];
        if (!listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            response = this.domain.getNcData().nclinesD.map(line => {
                let ncline = this.domain.getNcData().nclines.find(letter => letter.ncLetter == line.ncLetter);
                return {
                    "lineQty":        line.lineQty,
                    "ncLetter":       line.letterAndLine,
                    "disposition":    line.disposition,
                    "causeCode":      line.causeCode,
                    "defectCode":     ncline.defectCode,
                    "defectLocation": ncline.defectLocation,
                    "onlyLetter":     ncline.ncLetter
                };
            });
        } else {
            response = this.domain.getNcData().nclines.map(letter => {
                return {
                    "lineQty":        letter.lineQty,
                    "ncLetter":       letter.ncLetter + "1",
                    "disposition":    "",
                    "causeCode":      letter.causeCode,
                    "defectCode":     letter.defectCode,
                    "defectLocation": letter.defectLocation,
                    "onlyLetter":     letter.ncLetter
                };
            });
        }
        return response;
    }

    updateDisabled(letter: string, selecting: boolean): void {
        let idx = this.letterValues.indexOf(letter);
        if (idx > 1) {
            if (selecting) {
                idx--;
            }
            if (idx < 1) {
                idx = 1;
            }
            if (idx > this.letterValues.length - 1) {
                idx = this.letterValues.length - 1;
            }
            this.disabledValues = this.letterValues.slice(0, idx);
        }
    }

    ncTraceSplitClickOK() {
        let grid = this.splitGrid?.getGridInstance();
        let selected = grid.getSelectedRowsData();
        // validate
        if (this.splitGridData.length == this.splitSelectCount) {
            let message = this.vari[0].AT_LEAST_ONE_UNSELECTED;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        let message = this.emptyLetterCheck(selected);
        if (message) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockNc(this.domain.ncData.ncsn, false);
            return;
        }

        // validations passed, moving on
        hideModal("#splitTraceChoose")
        //
        this.splitToSingle = 'F';
        if (selected.length > 1) {
            let message;
            if (this.splitBySerial) {
                message = this.vari[0].SERIAL_TO_SINGLE_QUESTION;
            } else {
                message = this.vari[0].TRACEABLE_TO_SINGLE_QUESTION;
            }
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.splitToSingle = 'T';
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.splitToSingle = 'F';
                } else {
                    // they cancelled, so do nothing.
                    this.unlockNc(this.ncRecord.ncsn, false);
                    return;
                }
                this.promptUserForTaskPlanCopy(selected, null, false);
            });
        } else {
            this.promptUserForTaskPlanCopy(selected, null, false);
        }
    }

    ncSplitBySerial(selected) {
        this.ncTraceableSplit(selected);
    }

    ncSplitByLot(selected) {
        this.ncTraceableSplit(selected);
    }

    ncTraceableSplit(selected: TraceableElementDTO[]): void {
        let params: NonconformSplitTraceRequestDTO = {};
        params.ncsn = this.domain.selectedListRow.ncsn;
        params.businessUnit = this.userData.businessUnit;
        params.splitToSingle = this.splitToSingle;
        params.splitList = selected;
        params.copyNcTaskPlan = this.domain.copyNcTaskPlan;
        if (this.domain.selectedListRow.ncStatus === 'WD') {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        this.nonconformanceService.splitNcTraceable(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                this.domain.setNcData(data.nonconformanceDTO);
                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                this.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                this.splitByChoices();
                this.letterLists = null;
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }

    ncLetterSplitClickOK() {
        let grid = this.splitLetterGrid?.getGridInstance();
        let selected = grid.getSelectedRowsData();

        this.validateSplitByLetter(selected).then(newNcQty => {
            hideModal("#splitLetterChoose");
            // show NEW message
            let warningMessage = this.getVariMessage("SPLIT_NC_REVERSED_TO_NEW");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.promptUserForTaskPlanCopy(selected, newNcQty, true);
            });
        });
    }
    
    ncLetterSplit(selected, newNcQty) {
        let params: NonconformSplitLetterRequestDTO = {};
        params.ncsn = this.domain.ncData.ncsn;
        params.businessUnit = this.userData.businessUnit;
        if (!listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            params.splitFromDisposition = true;
        } else {
            params.splitFromDisposition = false;
        }
        params.splitList = selected;
        params.newNcQuantity = newNcQty;
        params.copyNcTaskPlan = this.domain.copyNcTaskPlan;
        this.nonconformanceService.splitNcLetter(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                this.domain.setNcData(data.nonconformanceDTO);
                this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                this.setHeaderInfo(data.nonconformanceDTO.ncRecord);
                this.clearSelectedLetterAndLine();
                this.domain.dispatchEvent('NC_RECORD_CHANGED');
                this.navigateToIdentification(null, true);
                this.splitByChoices();
                this.letterLists = null;
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }

    getLetterLists() {
        this.letterLists = new Map();
        let nc = this.domain.getNcData();
        if ( nc && nc.serialCreate && nc.serialCreate.length) {
            for (let i = 0; i < nc.serialCreate.length; i++) {
                let item = nc.serialCreate[i];
                if (this.letterLists.has(item.ncLetter)) {
                    this.letterLists.get(item.ncLetter).push(item.ncTransactSn);
                } else {
                    this.letterLists.set(item.ncLetter, [item.ncTransactSn]);
                }
            }
        }
    }

    emptyLetterCheck(selected) {
        let message = null;
        //
        this.getLetterLists();
        let tsn = null;
        let letter = null;
        let reduceLists = lodash.cloneDeep(this.letterLists);
        let keys = Object.keys(reduceLists).sort();
        for (let i = 0; i < selected.length; i++) {
            let item = selected[i].transactSn;
            for (let j = 0; j < keys.length; j++) {
                let key = keys[j];
                let arr = reduceLists.get(key);
                let ai = arr.findIndex( (val) => {
                    return val == item;
                });
                if (ai > -1) {
                    arr.splice(ai, 1);
                }
            }
        }
        for (let i = 0; i < keys.length - 1; i++) {
            let key = keys[i];
            if (reduceLists[key].length < 1) {
                tsn = this.letterLists.get(key)[this.letterLists.get(key).length - 1];
                letter = key;
                break;
            }
        }
        if ( tsn ) {
            let nc = this.domain.getNcData();
            let sm = nc.serialMaster.find( (item) => {
                return item.transactSn == tsn;
            });
            message = this.vari[0].SERIAL_SELECTED_CANNOT_BE_SPLIT;
            let tname;
            if (sm.serialNumber) {
                tname = sm.serialNumber;
            } else {
                let arr = [];
                arr.push(sm.lotCode ? sm.lotCode : "");
                arr.push(sm.dateCode ? sm.dateCode : "");
                arr.push(sm.heatCode ? sm.heatCode : "");
                arr.push(sm.traceCode ? sm.traceCode : "");
                tname = arr.join(":");
            }
            message = message.replace("%1%", tname);
            message = message.replace("%2%", letter);
        }
        return message;
    }

    validateSplitByLetter(selectedLetters: SplitLetterDataType[]): Promise<number> {
        let splitQty = selectedLetters.map(o=>o.lineQty).reduce((a, b)=>a + b);
        let origNcQty = this.domain.ncData.ncRecord.ncQtyNc;
        let newNcQty = origNcQty - splitQty;
        let failed = newNcQty < 1;

        if (!failed) {
            for (let i in this.domain.getNcData().nclines) {
                let letter = this.domain.getNcData().nclines[i];
                let index = selectedLetters.findIndex(l => l.onlyLetter == letter.ncLetter);
                if ( (index == -1 && letter.lineQty > newNcQty && letter.lineQty != origNcQty)
                    || (index > -1 && letter.lineQty - splitQty > newNcQty)) {
                    failed = true;
                    break;
                }
            }
        }

        if (!failed && !listNullOrEmpty(this.domain.getNcData().nclinesD)) {
            for (let i in this.domain.getNcData().nclinesD) {
                let line = this.domain.getNcData().nclinesD[i];
                let index = selectedLetters.findIndex(l => l.ncLetter == line.letterAndLine);
                if (index == -1 && line.lineQty > newNcQty && line.lineQty != origNcQty) {
                    failed = true;
                    break;
                }
            }
        }

        if (failed) {
            let message = this.getVariMessage("CANNOT_SPLIT_NC_LETTER_WILL_LEAVE_PARTIAL_QTY");
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.reject();
        } else {
            return Promise.resolve(newNcQty);
        }
    }

    ncTypeSelectCreate(): void {
        this.showNcTypeListModal();
    }

    canClickDone(): boolean {
        return Boolean(this.domain.stateToReturn) || !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData);
    }

        processNcToNxtState(): void {
        let request = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           this.domain.getNcData().ncRecord.modLinkSn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    let editingLineItem: NcLineItem = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem;

                    switch(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState) {
                        case "app.nonconformance.ncdiscrepancy":
                        case "app.shopfloorexecution.sfenonconformance.sfencdiscrepancy":
                            if(!isNullOrEmpty(this.domain.ncData.nclines)) {
                                let index: number = this.domain.ncData.nclines.findIndex(lineItem => lineItem.ncLetter === editingLineItem.ncLetter);
                                if(index == -1) {
                                    this.domain.ncData.nclines.push(editingLineItem);
                                } else if(this.domain.childNcNotSaved) {
                                    this.domain.ncData.nclines[index] = editingLineItem;
                                } else {
                                    this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem = this.domain.ncData.nclines[index];
                                }
                            } else {
                                this.domain.ncData.nclines.push(editingLineItem);
                            }
                            break;

                        case "app.nonconformance.ncdisposition":
                        case "app.shopfloorexecution.sfenonconformance.sfencdisposition":
                            if(!isNullOrEmpty(this.domain.ncData.nclinesD)) {
                                let index: number = this.domain.ncData.nclinesD.findIndex(lineItem => lineItem.ncLetter === editingLineItem.ncLetter && lineItem.lineNumber === editingLineItem.lineNumber);
                                if(index == -1) {
                                    this.domain.ncData.nclinesD.push(editingLineItem);
                                } else if(this.domain.childNcNotSaved) {
                                    this.domain.ncData.nclinesD[index] = editingLineItem;
                                } else {
                                    this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem = this.domain.ncData.nclinesD[index];
                                }
                            } else {
                                this.domain.ncData.nclinesD.push(editingLineItem);
                            }
                            break;

                        default:
                            break;
                    }

                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.domain.selectedListRow = data;
                    this.setHeaderInfo(this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    this.domain.isFromChildNc = !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData);
                    let params = { 'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.previousState;
                    this.tipSharedService.uiRouter.stateService.go(stateToGo, params, { "reload": stateToGo });
                    if(this.domain.previousStateToReturn) {
                        this.domain.stateToReturn = this.domain.previousStateToReturn;
                    } else {
                        this.domain.stateToReturn = null;
                    }
                    this.domain.previousStateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    onDoneClick(): void {
        this.domain.isDoneButtonClicked = true
        if (this.domain.externalDomain) {
            this.domain.externalDomain.preventOpStepSelectionChangeDueToLinkedNCInProgress = false;
        }
        let ncRec = this.domain.getNcData();
        if (this.domain.fromPartSerialModal) {
            let stateToGo = 'app.nonconformance.ncidentification';
            if (this.domain.isShopFloorNc) {
                stateToGo = 'app.shopfloorexecution.sfenonconformance.sfencidentification';
            }

            this.domain.stateToReturn = null;
            if (!isNullOrEmpty(this.domain.modLinkNc) && this.domain.modLinkNc != "SFE") {
                this.domain.stateToReturn = this.domain.parentStateToReturn;
            }
            
            let params = {"ncsn": this.domain.partSerialModalParentNc, "fromPartSerialModal": true, "stateToReturn":  this.domain.stateToReturn};
            this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            this.domain.fromPartSerialModal = false;
            this.domain.partSerialModalParentNc = 0;  
        } else if (this.domain.previousState && isNullOrUndefined(this.domain.parentncsn) && objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
            let params = {
                "ncsn": null,
                "risn": null,
                "ncNumber": null,
                "ncStatus": null
            };
            if (ncRec) {
                params.ncsn = ncRec.ncsn;
                params.ncNumber = ncRec.ncnumber;
                params.ncStatus = ncRec.ncStatus;
                if (ncRec.modLinkFrom == "RI" && ncRec.modLinkSn) {
                    params.risn = ncRec.modLinkSn;
                }
            }
            let stateToGo = this.domain.previousState;
            this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            this.domain.previousState = null;
        } else if (this.domain.stateToReturn && this.domain.getNcData().ncRecord.modLinkFrom != "NC" && objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
            let params = { "ncsn": ncRec.ncsn,  "ncNumber": ncRec.ncnumber, "ncStatus": ncRec.ncStatus, "isHistoryModalOpen": this.domain.isHistoryModalOpen };
            let stateToGo = this.domain.stateToReturn;
            this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            this.domain.stateToReturn = null;
            this.domain.previousStateToReturn = null;
            this.domain.previousState = null;
            this.domain.siState = null;
            this.domain.isHistoryModalOpen = null;
        } else {
            if ((this.domain.getNcData().ncRecord.modLinkFrom == "NC" || objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) && isNullOrUndefined(this.domain.parentncsn)) {
                if (this.isEditingRecord()) {
                    let message = this.vari[0]["UNSAVED_QUERIES"];
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.childNcNotSaved = true;
                            this.processNcToNxtState();
                        }
                    });
                } else {
                    this.processNcToNxtState();
                }
            } else if (this.domain.getNcData().ncRecord.modLinkFrom == "CH") {
                let params = { 'chsn': this.domain.getNcData().ncRecord.modLinkSn };
                let stateToGo = 'app.complainthandling.chidentification';
                this.tipSharedService.uiRouter.stateService.go(stateToGo, params);
            } else if (this.domain.parentncsn != null) {
                this.navigateToParentNc(this.domain.parentncsn);
            }
        }
    }

    navigateToParentNc(ncsn: number): void {
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn,
            "isNcViewOnly":   false,
            "securityGroups": this.userData.securityGroups,
        };
        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    this.domain.setNcType(this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType());
                    this.domain.ncTypeObject = this.domain.getNcData().ncTypeObject ? this.domain.getNcData().ncTypeObject : this.domain.getNcType();
                    this.setHeaderInfo( this.domain.getNcData().ncRecord);
                    this.updateWithNcRecord(this.domain.getNcData().ncRecord); // TESTING THIS
                    let params = {'ncsn': this.domain.getNcData().ncRecord.ncsn };
                    let stateToGo = this.domain.stateToReturn;
                    this.tipSharedService.uiRouter.stateService.go(stateToGo, params, { "reload": stateToGo });
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                    this.domain.siState = null;
                }
            });
    }

    showModifyKeyData(): void {
        if (this.domain.headerInfo.keyDataNcsn) {
            this.lockNc(this.domain.ncData.ncsn).then( data => {
                if (this.domain.lockedNcsn == this.domain.ncData.ncsn) {
                    if (!this.keyDataGridConfig) {
                        this.keyDataGridConfig = this.getKeyDataGridConfig();
                    }
                    this.keyDataGridData = [];
                    this.keyDataModified = false;
                    this.keyDataModifiedRow = null;
                    this.keyDataSavedRow = null;
                    let params = {
                        "ncsn":         this.domain.headerInfo.keyDataNcsn,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.nonconformanceService.getNcKeyData(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.unlockNc(this.domain.ncData.ncsn, false);
                        } else {
                            for (let i = 0; i < data.keyData.length; i++) {
                                data.keyData[i].index = i;
                            }
                            this.keyDataOriginalData = lodash.cloneDeep(data.keyData);
                            this.keyDataCurrentData = lodash.cloneDeep(data.keyData);
                            this.keyDataGridData = data.keyData;
                            showModal('#modifyKeyDataModal')
                        }
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    modifyKeyDataClickOk(): void {
        if(!this.saveKeyData()) {
            return;
        }
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                this.tipSharedService.messageDialogBoxService.show("FROM_HOST_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            this.saveKeyDataToDb();
                        });
                    }
                });
                return; // exit after 1st row.fromHost
            }
        }
        // no row.fromHost
        this.tipSharedService.messageDialogBoxService.show("PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS", this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
            this.saveKeyDataToDb();
        });
    }

    hasEmptySerials() : boolean {
        if(this.keyDataModified && isNullOrEmptyZeroAsNotNull(this.keyDataModifiedRow.serialNum)) {
            this.tipSharedService.messageDialogBoxService.show("ENTER_SN_NUMBER", this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    modifyKeyDataClickCancel(): void {
        hideModal('#modifyKeyDataModal');
        this.unlockNc(this.domain.ncData.ncsn, false);
    }

    getFilteredKeyDataGridData() {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.keyDataGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getKeyDataGridConfig(): TipGridConfig<NcKeyDataDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceService.getKeyDataGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !listNullOrEmpty(this.keyDataGridData)) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.keyDataModified && !this.keyDataSavedRow) {
                this.keyDataSavedRow = e.oldData;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.keyDataModified = true;
                this.keyDataModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === 'dataRow') {
                if (this.keyDataModified && e.row.data.index != this.keyDataModifiedRow.index) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        e.setValue(args.value.toUpperCase());
                    };
                    e.component.selectRowsByIndexes([e.row.data.index]);
                }
            }
        };
        return gridConfig;
    }

    allowKeyDataFirst(): boolean {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    allowKeyDataPrev(): boolean {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index > 0;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataNext(): boolean {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    allowKeyDataLast(): boolean {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        if (dataGrid && !this.canSaveKeyData()) {
            let keys = dataGrid.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                let index = dataGrid.getRowIndexByKey(keys[0]);
                return index < this.getFilteredKeyDataGridData().length - 1;
            } else {
                return this.getFilteredKeyDataGridData().length > 0;
            }
        } else {
            return false;
        }
    }

    canSaveKeyData(): boolean {
        return this.keyDataModified;
    }

    canCancelKeyData(): boolean {
        return this.keyDataModified;
    }

    firstKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (!listNullOrEmpty(keys)) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (!listNullOrEmpty(keys)) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastKeyData(): void {
        let dataGrid = this.modifyKeyDataGrid?.getGridInstance();
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredKeyDataGridData().length - 1), false);
    }

    saveKeyData(): boolean {
        if(this.hasEmptySerials()) {
            return false;
        }
        if (this.canSaveKeyData()) {
            for (let i = 0; i < this.keyDataCurrentData.length; i++) {
                if (this.keyDataCurrentData[i].index === this.keyDataModifiedRow.index) {
                    this.keyDataCurrentData[i] = lodash.cloneDeep(this.keyDataModifiedRow);
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
        }
        return true;
    }

    cancelKeyDataChanges(): void {
        if (this.canCancelKeyData()) {
            if (this.keyDataSavedRow) {
                for (let i = 0; i < this.keyDataGridData.length; i++) {
                    if (this.keyDataGridData[i].index === this.keyDataSavedRow.index) {
                        this.keyDataGridData[i] = lodash.cloneDeep(this.keyDataCurrentData[i]);
                    }
                }
            }
            this.keyDataModified = false;
            this.keyDataModifiedRow = null;
            this.keyDataSavedRow = null;
            this.firstKeyData();
        }
    }

    saveKeyDataToDb(): void {
        let params = {
            "updates":      [],
            "businessUnit": this.userData.businessUnit
        };
        for (let row1 of this.keyDataOriginalData) {
            for (let row2 of this.keyDataCurrentData) {
                if (row1.index === row2.index) {
                    let different = false;
                    for (let name of Object.getOwnPropertyNames(row1)) {
                        if (row1[name] !== row2[name]) {
                            different = true;
                            break;
                        }
                    }
                    if (different) {
                        let saveRow = {
                            "ncsn":         row2.ncsn,
                            "oldSerialNum": row1.serialNum,
                            "newSerialNum": row2.serialNum,
                            "dateCode":     row2.dateCode,
                            "heatCode":     row2.heatCode,
                            "lotCode":      row2.lotCode,
                            "traceCode":    row2.traceCode
                        };
                        params.updates.push(saveRow);
                    }
                    break;
                }
            }
        }
        this.nonconformanceService.updateNcKeyData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dispatchEvent('NC_MODIFY_KEY_DATA_UPDATED');
                hideModal('#modifyKeyDataModal');
            }
            this.unlockNc(this.domain.ncData.ncsn, false);
        });
    }
    
    drilldownAssignedTo(): void {
        this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo.ncWhoResp,
            businessUnit: this.userData.businessUnit
        });
    }

    drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.domain.headerInfo.whoModified,
            businessUnit: this.userData.businessUnit
        });
    }

    allowCopyToClipboard(): boolean {
        return this.domain.ncData && this.domain.ncData.ncsn && !this.domain.isNcCreating;
    }

    copyToClipboard(): void {
        const ncRecord: ExtendedNonconformanceDTO = this.domain.ncData;
        const params: ClipboardLinkParamsType = {
            "state"        : ncIdentificationState.name,
            "snKey"        : "ncsn",
            "snValue"      : ncRecord.ncsn.toString(),
            "businessUnit" : ncRecord.businessUnit
        };
        copyLinkToClipboard(params);
    }

    showNcAuditTrails(): void {
        let customDataParams: AuditTrailCustomDataParams = {
            moduleFk: this.domain.ncType.ncTypePk,
            moduleRev: this.domain.ncType.typeRev,
            moduleSn: this.domain.headerInfo.ncsn,
            filterConditions: (elementData: NcCustomData, selectedAuditRecord: any) => {
                return (!elementData.ncLetter || elementData.ncLetter == selectedAuditRecord.ncLetter) && 
                    (!elementData.ncLine || elementData.ncLine == selectedAuditRecord.lineNumber);
            }
        }
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail("NC", this.domain.headerInfo.ncsn, this.domain.headerInfo.businessUnit, customDataParams);
        }); 
    }

    canViewDiscrepancy(): boolean {
        if (this.domain.selectedListRow ) {
            let stat = this.domain.selectedListRow.ncStatus;
            switch ( stat ) {
                case "NEW":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreNew349) || this.userData.menuAccessMap.NCtsCreatePreNew349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "SPR":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePreSupRvw349) || this.userData.menuAccessMap.NCtsCreatePreSupRvw349.accessType == 'N') {
                        return false;
                    }
                    break;
                case "WPD":
                    if (this.objectIsEmpty(this.userData.menuAccessMap.NCtsCreatePrePredis349) || this.userData.menuAccessMap.NCtsCreatePrePredis349.accessType == 'N') {
                        return false;
                    }
                    break;
                default:
                    break;
            }
        }
        return true;
    }
    
    saveNcType(): Promise<boolean> {
        let params = this.ncTypeSetupDomain.getSaveNcTypeReqDto();
        return firstValueFrom(this.nonconformanceService.saveOrUpdateNcType(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.ncType) {
                    this.ncTypeSetupDomain.saveNcTypeCallback(data.ncType, params.newNcType);
                    this.domain.setNcType(data.ncType);
                    this.domain.ncTypeObject = data.ncType;
                    this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
                }
                return true;
            }
        });
    }

    createLinkedCaCallback(caRecord: any, selectedLetters: any): Promise<void> {
        for (let j = 0; j < this.domain.ncData.nclines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (this.domain.ncData.nclines[j].ncLetter == selectedLetters[i].ncLetter) {
                    this.domain.ncData.nclines[j].canumber = caRecord.canumber;
                }
            }
        }
        let params_C: NclineListDTO = {
            "ncLineList":   this.domain.ncData.nclines,
            "ncsn":         this.domain.ncData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return firstValueFrom(this.nonconformanceService.saveNcDiscrepancy(params_C))
            .then(data2 => {
                if (data2.message) {
                    this.tipSharedService.messageDialogBoxService.show(data2.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.uiRouter.stateService.go('app.correctiveaction.caidentification', {"casn": caRecord.casn, "caReturnState": this.tipSharedService.stateInfoService.getCurrentState()});
                }
            });
    }

    createCa(): void {
        let propertyMapObj = {
            "caPn":                 "ncPn",
            "caPnRev":              "ncPnRev",
            "partDescription":      "ncPnDesc",
            "caSupplier":           "ncSupplier",
            "siteCode":             "siteCode",
            "workOrder":            "workOrder",
            "caCommodity":          "ncCommodity",
            "caContract":           "ncContract",
            "caModelNumber":        "ncModelNumber",
            "caProject":            "ncProject",
            "caPo":                 "ncPo",
            "caQtyNc":              "ncQtyNc",
            "caLotQty":             "ncLotQty",
            "caQtyInsp":            "ncQtyInsp",
            "caLn":                 "ncLn",
            "releaseNum":           "releaseNum",
            "mslLevel":             "mslLevel",
            "caPartCriticality":    "ncPartCriticality",
            "caPriority":           "ncPriority",
            "modLinkSn":            "ncsn",
            "caLocation":           "ncLocation",
            "caFactoryCode":        "ncFactoryCode",
            "fracasIdentifier":     "fracasIdentifier",
            "caProgramCode":        "ncProgramcode",
            "caSummary":            "ncSummary",
            "caBuyer":              "ncBuyer",
            "caSupPn":              "ncSupPn",
            "mfgPartNumber":        "mfgPartNumber",
            "caDrawNum":            "ncDrawNum",
            "caDrawRev":            "ncDrawRev",
            "workCenter":           "workCenter",
            "planner":              "planner",
            "lotNumber":            "lotNumber",
            "productGroup":         "productGroup",
            "productSubgroup":      "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "salesOrderNumber",
            "salesOrderLineNumber": "salesOrderLineNumber",
            "workSupervisor":       "workSupervisor"
        };
        let params: LinkedCaCreationParams = {
            "parentRecord":             this.domain.ncData.ncRecord,     //Object from where you want to copy data to CA identification
            "parentLines":              this.domain.ncData.nclines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":              new Map<string, string>(Object.entries(propertyMapObj)),      //Map which map properties of two module
            "currentModule":            'NC',           //Module in which you are currently in
            "letterFieldName":          'ncLetter',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect":        true,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":              null,     //allowLetterSelect is false than set the current line as default line
            "caDataField":              'canumber',       //casn or canumber in defaultLine/parentLines
            "moduleFk":                 this.domain.ncType.ncTypePk,
            "moduleRev":                this.domain.ncType.typeRev,
            "moduleName":               "NC",
            "moduleSn":                 this.domain.ncData.ncRecord.ncsn,
            "screenName":               "ncIdentification",
            "stateToReturnFromParent":  this.domain.stateToReturn
        };

        if (this.domain.ncData.nclines.length == 1) {
            params.allowLetterSelect = false;
            params.defaultLine = this.domain.ncData.nclines[0];
        }
        this.lockNc(this.domain.ncData.ncRecord.ncsn).then( data => {
            if (this.domain.lockedNcsn == this.domain.ncData.ncRecord.ncsn && !this.domain.lockedByOther) {
                this.linkedCaCreationPrompt.loadComponent().then(element => {
                    element.openLinkedCaCreationPrompt(params)
                });
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelCreationUnlock(): void {
        this.unlockNc(this.domain.lockedNcsn);
    }

    openNcLetterModal(): void {
        this.ncDiscDesc = "";
        this.ncDispInst = "";
        this.ncLetterListGridData = [];
        this.currentSelectedNcLetter = null;
        this.ncLetterListGridConfig = this.getNcLetterListGridConfig();
        this.setNcLetterModalEditorConfig();
        if (this.domain.ncData) {
            this.ncLetterListGridData = lodash.cloneDeep(this.domain.ncData.viewLetterList);
            this.hideNcLineDFields();
        }
        this.initNcLetterAttachmentSettings();
        showModal("#selectNcLetterModal");
    }

    hideNcLineDFields(): void {
        if (this.domain.getPwAdmin().allowViewWdPriorToWcl === "F" && this.domain.ncData.ncStatus !== "WCL" && this.domain.ncData.ncStatus !== "CLS") {
            this.ncLetterListGridData = this.ncLetterListGridData.map(item => {
                item.lineNumber = null;
                item.dispCauseCode = null;
                item.dispDisposition = null;
                item.dispLineQty = null;
                item.costOfQuality = null;
                return item;
            });
        }
    }

    initNcLetterAttachmentSettings(): void {
        this.ncDispInstAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncDiscDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    getNcLetterListGridConfig(): TipGridConfig<NcLineDDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncLetterListGridContainer);
        gridConfig.columns = this.getNcLetterListGridColumns();
        gridConfig.showBorders = true;
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (!listNullOrEmpty(this.ncLetterListGridData)) {
                e.component.selectRowsByIndexes([0]);
                this.currentSelectedNcLetter = this.ncLetterListGridData[0];
                this.getAllMemoTextForNcLetter();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.currentSelectedNcLetter = this.ncLetterListGridData[this.ncLetterListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedNcLetter = e.data;
                this.getAllMemoTextForNcLetter();
            }
        };
        
        gridConfig.stateStoring = this.ncLetterListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncLetterListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAllMemoTextForNcLetter(): void {
        if (this.currentSelectedNcLetter) {
            this.ncDispInstAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.dispAttachmentGrp;
            this.ncDiscDescAttachmentSettings.attachmentGrp = this.currentSelectedNcLetter.discAttachmentGrp;
            this.ncGetMemoText(this.currentSelectedNcLetter.nclineMtsn, "ncDiscDesc");
            this.ncGetMemoText(this.currentSelectedNcLetter.dispMtsn, "ncDispInst");
        }
    }

    ncGetMemoText(id: number, key: string): void {
        let params = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         id,
            "businessUnit": this.userData.businessUnit
        };
        this.nonconformanceService.getMemoText(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this[key] = data.text;
            }
        });
    }

    setNcLetterModalEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.readOnly = true;
        editorConfig.height = 400;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncDiscDescCommentsContainer, editorConfig);
        setHtmlConfigToComponent(this.ncDispInstContainer, editorConfig);
        setHtmlConfigToComponent(this.refToMemoTextContainer, editorConfig);
    }

    getNcLetterListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   this.vari[0].LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   this.vari[0].LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'discLineQty',
                "caption":   this.vari[0].DISC_LINE_QTY,

            },
            {
                "alignment": 'center',
                "dataField": 'discCauseCode',
                "caption":   this.vari[0].DISC_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'discDisposition',
                "caption":   this.vari[0].DISC_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   this.vari[0].DISC_DEFECT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   this.vari[0].DISC_DEFECT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   this.vari[0].DISC_DEFECT_LOCATION,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   this.vari[0].DISC_COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   this.vari[0].DISC_PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'corrCode',
                "caption":   this.vari[0].CACO_CORR_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'caCode',
                "caption":   this.vari[0].CACO_CA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispCauseCode',
                "caption":   this.vari[0].DISP_CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dispDisposition',
                "caption":   this.vari[0].DISP_DISPOSITION,
            },
            {
                "alignment": 'center',
                "dataField": 'dispLineQty',
                "caption":   this.vari[0].DISP_LINE_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'costOfQuality',
                "caption":   this.vari[0].DISP_COST_OF_QUALITY,
            },
            {
                "alignment": 'center',
                "dataField": 'physicalQty',
                "caption":   this.vari[0].WCLS_PHYSICAL_QTY,
            }
        ];
        return columns;
    }

    workFlowActive(): boolean {
        let pwadminExt = this.getPwAdminExt();
        if (this.domain.ncType && this.domain.ncType.enableNcHold && this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowEnabled = (this.domain.ncType.enableNcHold == "T" || this.domain.ncType.activateOutboundWorkflow == "T") ? true : false;
        } else {
            this.isWorkflowEnabled = false;
        }
        if (this.domain.ncData && this.domain.ncData.ncStatus) {
            this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.domain.ncData.ncStatus == "WD" && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit)
                || ( !pwadminExt ||  pwadminExt.allowModifyNcWorkflow === "F");
        } else {
            this.isWorkflowReadOnly = true;
        }
        return this.isWorkflowEnabled;
    }

    getPwAdminExt(): NcPwadminExt {
        let ncPwadmin = lodash.cloneDeep(this.domain.getPwAdmin());
        if (!ncPwadmin) {
            return null;
        }
        if (!ncPwadmin.ncPwadminExt) {
            ncPwadmin.ncPwadminExt = {
                'allowModifyNcWorkflow': "T"
            };
        }
        return ncPwadmin.ncPwadminExt;
    }

    openWorkflowModal(): void {
        this.currentWorkflow = {};
        this.ncRecord = this.domain.getNcData().ncRecord;
        if (this.ncRecord.ncsn) {
            this.focusId = "";
            //set temp values for NC data for binding
            this.currentWorkflow.operationCode = this.ncRecord.operationCode;
            this.currentWorkflow.stepOrder = this.ncRecord.stepOrder;
            this.currentWorkflow.stepOrderSub = this.ncRecord.stepOrderSub;
            this.currentWorkflow.holdOperationCode = this.ncRecord.holdOperationCode;
            this.currentWorkflow.holdStepOrder = this.ncRecord.holdStepOrder;
            this.currentWorkflow.holdStepOrderSub = this.ncRecord.holdStepOrderSub;
            this.currentWorkflow.reworkOperationCode = this.ncRecord.reworkOperationCode;
            this.currentWorkflow.reworkStepOrder = this.ncRecord.reworkStepOrder;
            this.currentWorkflow.reworkStepOrderSub = this.ncRecord.reworkStepOrderSub;
            showModal('#workflowModal');
        }
    }

    cancelWorkflow(): void {
        hideModal('#workflowModal');
    }

    workflowWarningClickOk(): void {
        showModal('#workflowModal');
    }

    saveWorkflow(): void {
        let params: BaseNonconformanceDTO = {
            "businessUnit":        this.ncRecord.businessUnit,
            "workOrder":           this.ncRecord.workOrder,
            "holdOperationCode":   this.currentWorkflow.holdOperationCode,
            "holdStepOrder":       this.currentWorkflow.holdStepOrder,
            "holdStepOrderSub":    this.currentWorkflow.holdStepOrderSub,
            "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
            "reworkStepOrder":     this.currentWorkflow.reworkStepOrder,
            "reworkStepOrderSub":  this.currentWorkflow.reworkStepOrderSub,
        };

        this.nonconformanceService.validateNcWorkFlow(params).subscribe(data => {
            if (data.message) {
                this.focusId = data.message;
                let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
                this.warningMessage = this.getVariMessage("OP_DOES_NOT_EXIST_ROUTING");
                this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage(field));
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                hideModal('#workflowModal');
                if (this.ncRecord.operationCode != this.currentWorkflow.operationCode ||
                    this.ncRecord.stepOrder != this.currentWorkflow.stepOrder ||
                    this.ncRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
                    this.ncRecord.holdStepOrder != this.currentWorkflow.holdStepOrder ||
                    this.ncRecord.holdStepOrderSub != this.currentWorkflow.holdStepOrderSub ||
                    this.ncRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
                    this.ncRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
                    this.ncRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
                    this.ncRecord.operationCode = this.currentWorkflow.operationCode;
                    this.ncRecord.stepOrder = this.currentWorkflow.stepOrder;
                    this.ncRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
                    this.ncRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
                    this.ncRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
                    this.ncRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
                    this.ncRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
                    this.ncRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
                    this.domain.isNcUpdating = true;
                    if (this.domain.isShopFloorNc) {
                        this.ncWorkflowUpdated = true;
                    }
                    this.saveNcData(this.ncRecord);
                }
            }
        });
    }

    stepOrderFindHold(): void {
        this.workFlowStepFind = "hold";
        this.showStepOrderFindForm();
    }

    stepOrderFindRework(): void {
        this.workFlowStepFind = "rework";
        this.showStepOrderFindForm();
    }

    showStepOrderFindForm() {
        this.domain.stepOrderOkClick = this.stepOrderFindFormGridClickOK.bind(this);
        this.domain.stepOrderFindForm.loadComponent().then(element => {
            element.showFindForm(this.ncRecord.workOrder);
        });
    }

    stepOrderFindFormGridClickOK(selectedRow: StepOrderFindFormEventType): void {
        if (!listNullOrEmpty(selectedRow) && selectedRow[0].workOrder) {
            if (this.workFlowStepFind == "hold") {
                this.currentWorkflow.holdStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.holdOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.holdStepOrderSub = selectedRow[0].stepOrderSub;
            } else if (this.workFlowStepFind == "rework") {
                this.currentWorkflow.reworkStepOrder = selectedRow[0].stepOrder;
                this.currentWorkflow.reworkOperationCode = selectedRow[0].operationCode;
                this.currentWorkflow.reworkStepOrderSub = selectedRow[0].stepOrderSub;
            }
            this.workFlowStepFind = "";
        }
    }

    // Getting Purchasing Detail data

    getPurchasingDetailInfo(): void {
        this.purchasingDetailsData = [];
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params: PurchasingDetailRequestDTO = {
                "businessUnit":   ncRecord.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber":       ncRecord.ncPo,
                "poLine":         ncRecord.ncLn
            };
            this.nonconformanceService.getPurchasingDetailForByReceiver(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.purchasingDetailsData = data.receipts || [];
                    showModal("#purchasingDetailModal");
                    this.loadPurchasingDetailGrid();
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show("REQUIRED_FIELD_MISSING_FOR_GETTING_PURCHASING_DETAILS", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig(): TipGridConfig<PurchasingDetailReceipt> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.purchasingDetailGridContainer);
        gridConfig['columns'] = this.getReceiptsGridColumns();
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.purchasingDetailGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.purchasingDetailGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getReceiptsGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   this.vari[0].RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.vari[0].PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   this.vari[0].PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   this.vari[0].DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   this.vari[0].TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   this.vari[0].PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   this.vari[0].PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   this.vari[0].PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   this.vari[0].TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   this.vari[0].LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   this.vari[0].QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   this.vari[0].QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   this.vari[0].QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOpen',
                "caption":   this.vari[0].QUANTITY_OPEN,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   this.vari[0].QUANTITY_ACCEPTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRejected',
                "caption":   this.vari[0].QUANTITY_REJECTED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   this.vari[0].QUANTITY_SCRAPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   this.vari[0].QUANTITY_MRB,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDestroyed',
                "caption":   this.vari[0].QUANTITY_DESTROYED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   this.vari[0].HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   this.vari[0].HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   this.vari[0].HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    updateLockStatus(lockSn: number, lockByOther: boolean): void {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    startStampClickEvent(element: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }
    
    openPartNumberFindFromUpdateTC() {
        this.domain.updateTcModalRecord.isFromUpdateTcModal = true;
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    partNumberFindFormGridClickOK (selectedRow: PartNumberFindFormEvent) {
        if (this.domain.updateTcModalRecord.isFromUpdateTcModal) {
            this.domain.updateTcModalRecord.replacePartNumber = selectedRow[0].partNumber;
            this.domain.updateTcModalRecord.isFromUpdateTcModal = false;
        }
    }

    openSerialAssignFindForm(): void {
        this.serialAssignFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    serialAssignFindFormGridClickOK(selectedRow: SerialAssignFindFormEventType): void {
        if (selectedRow[0] && selectedRow[0].serialnum) {
            this.domain.updateTcModalRecord.replaceSerialNumber = selectedRow[0].serialnum;
        }
    }

    showNcSubscription() {
        this.ncSubscriptionComponent.loadComponent()
            .then(element => {
                element.openNcSubscriptionPrompt(
                    this.domain.getNcData().ncRecord,
                    this.domain.getPwAdmin(),
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

    updateNcTabUrls(fromSfe: boolean = false): void {
        this.ncTabUrlMap.set("ncList", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfenclist" : "app.nonconformance.nclist"); 
        this.ncTabUrlMap.set("ncIdentification", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencidentification" : "app.nonconformance.ncidentification"); 
        this.ncTabUrlMap.set("ncDiscrepancy", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencdiscrepancy" : "app.nonconformance.ncdiscrepancy"); 
        this.ncTabUrlMap.set("ncCauseCorrectiveAction", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction" : "app.nonconformance.nccausecorrectiveaction"); 
        this.ncTabUrlMap.set("ncDisposition", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencdisposition" : "app.nonconformance.ncdisposition"); 
        this.ncTabUrlMap.set("ncApprovals", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencapprovals" : "app.nonconformance.ncapprovals"); 
        this.ncTabUrlMap.set("ncClosure", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencclosure" : "app.nonconformance.ncclosure"); 
        this.ncTabUrlMap.set("ncActionHistory", fromSfe ? "app.shopfloorexecution.sfenonconformance.sfencactionhistory" : "app.nonconformance.ncactionhistory"); 
    }

    getDefaultContacts() {
        if (isNullOrEmpty(this.userData.restrictSupplier)) {
            return Promise.resolve();
        }
        let ncRecord = this.domain.getNcData().ncRecord;
        if (ncRecord && ncRecord.ncSupplier) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getSupplierDefaultContacts(params)).then(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show("VIEW_PERSON_APPR_GRP", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if (!listNullOrEmpty(data.contactList)) {
                        if (isNullOrEmpty(this.domain.defaultContacts)) {
                            this.domain.defaultContacts = [];
                        }
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        let comments = this.documentReversalCommentModel;
        if (newWhoResp) {
            this.doReverseNc(comments, null, approvalGroup, newWhoResp);
        }
    }

    getNcTaskPlanGridDataAndValidate(){
        let lineNumbers:any = null;
        let ncLetterList:any = null;
        let params: NonconformanceTaskLoadRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "ncsn":               this.ncRecord.ncsn,
            "lineNumber":         lineNumbers,
            "fromSQM":            "SQM",
            "ncLetterList":       ncLetterList //Don't send anything if tasks are consolidated into one letter
        };
        
        this.angularDataService.nonconformanceTaskLoad(params).pipe(map(result => result.body)).subscribe(result => {
            let message = result.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTaskPlanGridData = result.taskPlanData ? result.taskPlanData : [];
                this.validateDueDateAssignToForTaskCode();
            }
        });
       }

       validateDueDateAssignToForTaskCode(){
        let validationMessage = "";
        let dateAndAssgnToList:any[] = [];
        let dateList:any[] = [];
        let assignToList: any[] = [];
        for (let i = 0;i < this.ncTaskPlanGridData.length;i++) {
            if(((this.ncRecord.ncStatus == 'WD' && this.domain.ncData.ncTypeObject.validateAssignedToDueDateWd == 'T') || (this.ncRecord.ncStatus == 'WCL' && this.domain.ncData.ncTypeObject.validateAssignedToDueDateWcl == 'T')) && (isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) || isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue))){
                if(isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) && isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue))
                {
                    dateAndAssgnToList.push(this.ncTaskPlanGridData[i].taskCode +" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }else if(isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo) && !isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue)){

                    assignToList.push(this.ncTaskPlanGridData[i].taskCode +" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }else if(isNullOrEmpty(this.ncTaskPlanGridData[i].dateActionDue) && !isNullOrEmpty(this.ncTaskPlanGridData[i].assignTo))
                {
                    dateList.push(this.ncTaskPlanGridData[i].taskCode+" Letter: [" +this.ncTaskPlanGridData[i].ncLetter +"]");
                }
            }
        }

        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){
             
            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                      + dateAndAssgnToList.toString() + "\n" ;
            }

            if(assignToList.length > 0){
                validationMessage += this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }

            if(dateList.length > 0 ){
                validationMessage += this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
                                    + dateList.toString() + "\n" ;
            }
            
        }

        if(validationMessage.length > 0)
        {
            this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }else if(isNullOrEmpty(validationMessage)){
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.dispatchEvent("NC_RECORD_PROCESS");
            });
        }
    }

    checkClockOnAndPriorOperations() {
        let failedOpCodeList = priorStepOrdersIncomplete(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord, this.domain.externalDomain.originalOperationGridData);
        if (failedOpCodeList) {
            this.priorOpNotCompletedMsg = this.getVariMessage("WARN_COMPLETE_PRIOR_OPERATION_SIMPLE");
            this.failedOpCodeList =  failedOpCodeList;
            showModal(this.incompleteOpModal.nativeElement);
            return;
        }
        this.checkClockOn();
    }

    ncPopuDataClickOk(data: popupOkClickType) : void {
        this.domain.popupOkClickedData = data;
        this.domain.dispatchEvent("POP_UP_DATA_OK_CLICKED");
    }

    ncPopupDataClickCancel() : void {
        this.domain.dispatchEvent("POP_UP_DATA_CANCEL_CLICKED");
    }

    loadPopupCodeSetupData(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.nonconformanceService.getPopupCodeSetupData(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.popupCodeSetupData = data;
                }
            });
    }

    loadManufacturerList(): void {
        let params = {
            "businessUnit":     this.userData.businessUnit
        };
        this.angularDataService.findManufacturerList(params)
            .subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.manufactuerList = data.gManufacturerList;
                }
            });
    }

    shouldWoBeVisibleInHeader() {
        return !isNullOrEmpty(this.domain.headerInfo.workOrder); 
    }

    shouldRecNumBeVisibleInHeader() {
        return !isNullOrEmpty(this.domain.headerInfo.ncRecNum);
    }

	areNavigationButtonsHidden(): boolean {
		return this.tipSharedService.stateInfoService.getCurrentState() == 'app.nonconformance.nclist';
	}

    async loadListForNcReportDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        } 
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {       
                if(!isNullOrUndefined(downloadReport) && downloadReport) {
                    params.exportingData = true;
                } else {
                    params.exportingData = false;
                }
                params.requireTotalCount = true;
                
                return firstValueFrom(this.angularDataService.queryNcList(params).pipe(
                    map(res => res.body)
                )).then((response)=>{
                    if(response){
                        if (response.message && response.messageType != "INFO") {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        } else {
                            if (response.message) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            if (downloadReport) {
                                this.domain.ncListForDownload = response.ncList;
                            }
                            return Promise.resolve({
                                "data": this.domain.getNcList(),
                                "totalCount": response.totalCount
                            });
                        }
                    }
                });         
         }
    }

    hidden(): boolean {
       return  this.tipSharedService.stateInfoService.getCurrentState() == 'app.nonconformance.nclist';
	}

    promptUserForTaskPlanCopy(selected: any, newNcQty: number, isLetterSplit: boolean): void {
        // prompt user for task planning copy based on nc type setup
        this.domain.copyNcTaskPlan = false;
        if (this.domain.ncData.nclinesD.length > 0) {
            let lineNumbers:any = null;
            let ncLetterList:any = null;
            let params: NonconformanceTaskLoadRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "loginId":            this.userData.loginId,
                "ncsn":               this.domain.ncData.ncRecord.ncsn,
                "lineNumber":         lineNumbers,
                "fromSQM":            "SQM",
                "ncLetterList":       ncLetterList //Don't send anything if tasks are consolidated into one letter
            };
            
            this.angularDataService.nonconformanceTaskLoad(params).pipe(map(result => result.body)).subscribe(result => {
                let message = result.message;

                if (this.domain.ncData.ncTypeObject.splitNcWithTaskPlan === "P" && !message) {
                    // Will prompt with yes/no and all lines associated
                    if(isLetterSplit) {
                        this.showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected, selected, newNcQty, isLetterSplit, result.taskPlanData);
                    } else {
                        let params2: NcSerialCreateListDTO = {
                            "ncSerailCreateList": null
                        };
                        params2.ncSerailCreateList = selected.map(item => ({ ncsn: this.domain.ncData.ncRecord.ncsn, 
                                                                                                  businessUnit: this.userData.businessUnit, 
                                                                                                  ncTransactSn: item.transactSn }));
                                                                                                  
                        this.nonconformanceService.getNcSerialDispListWithLetterLine(params2).subscribe(data => {
                            const uniqueLineLetter = new Set();
                            let ncSerialDispList: NcSerialDisp[] = data.ncSerialDispList.filter(item => {
                                const value: string = item.ncLetter + item.lineNumber.toString();
                                if (uniqueLineLetter.has(value)) {
                                    return false;
                                }
                                uniqueLineLetter.add(value);
                                return true;
                            });;
  
                            this.showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected, ncSerialDispList, newNcQty, isLetterSplit, result.taskPlanData);
                        });
                    }

                } else if (this.domain.ncData.ncTypeObject.splitNcWithTaskPlan === "A") {
                    this.domain.copyNcTaskPlan = true;
                    let message = this.getVariMessage("NONCONFORMANCE_SPLIT_AUTO");
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {   
                        this.ncSplit(selected, newNcQty, isLetterSplit);
                    });
                } else {
                    this.ncSplit(selected, newNcQty, isLetterSplit);
                }
                
            });            
        } else {
            this.ncSplit(selected, newNcQty, isLetterSplit);
        }
    }

    ncSplit(selected: any, newNcQty: number, isLetterSplit: boolean): void {
        if(isLetterSplit) {
            this.ncLetterSplit(selected, newNcQty);
        } else {
            if (this.splitBySerial) {
                this.ncSplitBySerial(selected);
            } else {
                this.ncSplitByLot(selected);
            }
        }
    }

    showMessageWithSelectedLineLetterAndTaskPlanForSplit(selected: any, selectedLineLetters: any, newNcQty: number, isLetterSplit: boolean, taskPlanData: TaskPlanDataDTO[]): void {
        // Build replacement string based on ncLinesD with required task planning
        var linesWithTaskPlan = "";
        for (var i = 0; i < this.domain.ncData.nclinesD.length; i++) {
            let onlyLetterD: string = this.domain.ncData.nclinesD[i].ncLetter;
            let onlyLineD: number = this.domain.ncData.nclinesD[i].lineNumber;
            let lineAndLetterD: string = onlyLetterD + onlyLineD.toString();
            if(selectedLineLetters.some(item => item.ncLetter === lineAndLetterD || (item.ncLetter === onlyLetterD && item.lineNumber && item.lineNumber === onlyLineD)) 
                && taskPlanData.some(item => item.ncLetter === onlyLetterD && item.lineNumber === onlyLineD)) {
                if (linesWithTaskPlan.length != 0) {
                    linesWithTaskPlan += ", ";
                }
                linesWithTaskPlan += lineAndLetterD;        
            }
        }

        // Display NC Split Yes/No prompt
        let message = this.getVariMessage("NONCONFORMANCE_SPLIT_ONE_OR_MORE_NC_LETTER").replace('%1%', linesWithTaskPlan);
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.domain.copyNcTaskPlan = true;
            }
            this.ncSplit(selected, newNcQty, isLetterSplit)
        });
    }

    showNcTypeListModal(): void {
        this.ncTypeListModal.loadComponent().then(element => {
            let ncTypeListModalParams: NcTypeListParams = {
                "modLinkFrom": "NC",
                "typeSrClass": this.domain.isShopFloorNc ? "P" : "",
                "modalTitle": "PLEASE_ENTER_NC_TYPE",
                "filterCurrentNcType": false,
                "isAppliedToShopFloor": this.domain.isShopFloorNc ? true : false
            }
            element.showModal(ncTypeListModalParams);
        });
    }
}
