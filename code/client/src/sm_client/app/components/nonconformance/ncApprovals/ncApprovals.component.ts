import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, SecurityContext } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { StateParams } from "@uirouter/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { NcApprovalsService } from "./ncApprovals.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { NcApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncApprovalsListRequestDTO.model";
import { NcAppr } from "src/sm_client/app/common/dataservice/domain/ncAppr.model";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import config from "devextreme/core/config";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import lodash from "lodash";
import { NCApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCApprovalCommentsRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSortApprovalRequestDTO.model";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { Observable, Observer, Subscription } from "rxjs";
import { ChangeDetectionService } from "src/sm_client/app/utils/performance/change-detection.service";
import { ResourceManagementService } from "src/sm_client/app/utils/performance/resource-management.service";
import { LoggingService } from "src/sm_client/app/utils/performance/logging.service";
import { RichTextEditorService } from "src/sm_client/app/utils/editor/rich-text-editor.service";
import { EditorUsagePattern } from "src/sm_client/app/utils/editor/rich-text-editor.types";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'nc-approvals',
    templateUrl: './ncApprovals.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcApprovalsComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    /** Array to track timers for cleanup */
    private cleanupTimers: number[] = [];
    
    // Model properties for editor content
    private approvalCommentsModel: string = '';
    private instructionCommentsModel: string = '';
    
    // Using standardized SubSink from BaseComponentController
    // The inherited properties 'subSink' and 'componentDestroyed' are used for subscription management
    
    /**
     * Configurable debounce time for editors in milliseconds
     * Used to improve performance by reducing the frequency of updates
     */
    private readonly editorDebounceTime = 300;
    /**
     * Type-safe property names for model binding
     */
    private readonly MODEL_PROPERTIES = {
        approvalComments: 'approvalCommentsModel',
        instructionComments: 'instructionCommentsModel'
    } as const;
    
    /**
     * Configures an editable HTML editor component with comments-style settings
     * Using type-safe approach for property access
     * @param editorComponent The HTML editor component to configure
     * @param propertyName Property name from MODEL_PROPERTIES
     * @param height Optional height for the editor (defaults to 250px)
     */
    private configureEditableCommentsEditor(
        editorComponent: DxHtmlEditorComponent, 
        propertyName: 'approvalComments' | 'instructionComments',
        height: number = 250
    ): void {
        if (!editorComponent) {
            this.loggingService.warn(`Editor component ${propertyName} is not available`);
            return;
        }
        
        // Get the model property name from the mapping
        const modelProperty = this.MODEL_PROPERTIES[propertyName];
        
        // Use standard editor configuration
        this.richTextEditorService.configureEditor(editorComponent, {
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
                // Only update if component is still active
                if (this.componentDestroyed) return;
                
                // Sanitize content before saving to model
                if (content !== null && content !== undefined) {
                    const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                    if (sanitizedContent !== null) {
                        // Add property existence check before assignment
                        if (modelProperty in this) {
                            (this as any)[modelProperty] = sanitizedContent;
                            // Notify of data modification
                            this.dataModified();
                        }
                    }
                }
            }
        });
    }


	@ViewChild('loginIdGrid') loginIdGrid: GridComponent;
	@ViewChild('ncApprovalsGrid') ncApprovalsGrid: GridComponent;
	ncApprovalsGridHelper: GridHelper;
	
    @ViewChild("approvalComments") approvalComments: DxHtmlEditorComponent;
    @ViewChild("instructionComments") instructionComments: DxHtmlEditorComponent;
	
    @ViewChild("updateCommentsAttachment") updateCommentsAttachment: TipAttachmentBarComponent;
    @ViewChild("commentsAttachment") commentsAttachment: TipAttachmentBarComponent;
	updateCommentsAttachSettings: TipAttachmentSettings;
	commentsAttachSettings: TipAttachmentSettings;

    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
	
	stateName: string;
	stateParams: StateParams;
	ncApprovalsGridContainer: string = "ncApprovalsGridContainer";
	ncApprovalsGridData: NcAppr[] = [];
	currentRevision: string = "";
	ncApprovalsgridCanEdit: boolean = false;
	forceLoginChange: () => void;
	ncApprovalsGridConfig: TipGridConfig<NcAppr>;
	ApprUserName: string;
	addApprovalGrp: boolean;
	isStatusViewOnly: boolean;
	selectedRowData: NcAppr;
	ncRowData: NcAppr;
	previousComments: string;
	previousMemoAttachement: number;
	nextStatusAssignee: string;
	loginIdGridData: GApprGroupsToLoginRel[];
	loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
	assignToTemp: string;
	approveStatus: string;
	doProcessToNextStatus: boolean;
	loginIdContainer: string = 'loginIdContainer';
	nextOrder: number;
	ApprPassword: string;
	thisContext: any;
    splittedWarningMsgs: string[];

	constructor(
        public domain: NonconformanceDomain, 
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService, 
        public nonconformanceService: NonconformanceService,
        private ncApprovalsService: NcApprovalsService,
        private cdr: ChangeDetectorRef,
        private cdService: ChangeDetectionService,
        private loggingService: LoggingService,
        private resourceManagement: ResourceManagementService,
        private richTextEditorService: RichTextEditorService,
        private sanitizer: DomSanitizer
    ) {
        super('ncDiscrepancy', domain, tipSharedService, notificationService, nonconformanceService);
        
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.ncData = {};
        this.ncRecord = {};
        this.thisContext = this;
	}

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		this.siState = this.domain.getSiStateData();
		
		this.setIsStatusViewOnly(false);

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.isStatusViewOnly = true;
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
			this.saveData();
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
			this.process(true, true);
		});

		if (this.stateParams.reverse) {
			this.handleReverse();
		}
		config({
			forceIsoDateParsing: false,
		})

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
	}

    /**
     * Creates a managed timeout that is automatically tracked and cleaned up when component is destroyed
     * @param callback Function to execute after delay
     * @param delay Delay in milliseconds
     * @param description Optional description for debugging
     * @returns The timer ID, automatically tracked for cleanup
     */
    private createManagedTimeout(callback: () => void, delay: number, description?: string): number {
        return this.resourceManagement.createManagedTimeout(
            callback,
            delay,
            this.cleanupTimers,
            this.componentDestroyed, // Using standardized flag from BaseComponentController
            description
        );
    }
    
    /**
     * Creates a managed subscription that is automatically tracked and cleaned up when component is destroyed
     * Uses standardized SubSink from BaseComponentController
     * @param observable The observable to subscribe to
     * @param observer The observer or next callback
     * @param description Optional description for debugging
     * @returns The subscription, automatically tracked for cleanup
     */
    private createManagedSubscription<T>(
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
        
        // Add to standardized SubSink for cleanup
        this.subSink.add(subscription);
        
        return subscription;
    }
    
    /**
     * Manually trigger change detection
     * Includes safety checks for component destruction state
     * @returns True if change detection was triggered, false otherwise
     */
    private detectChanges(): boolean {
        return this.cdService.detectChanges(
            this.cdr,
            this.componentDestroyed, 
            'NcApprovalsComponent'
        );
    }

	ngOnDestroy(): void {
	    try {
    	    // Clean up timers using the resource management service
            this.resourceManagement.cleanupTimers(this.cleanupTimers);
            
            // Restore default config
            config({
                forceIsoDateParsing: true,
            });
            
            // Clean up service subscriptions
            this.ncApprovalsService.cleanup();
        } catch (err) {
            this.loggingService.error('Error during component cleanup:', err);
        } finally {
            // Always call parent onDestroy which handles SubSink cleanup and sets componentDestroyed flag
            super.onDestroy();
        }
	}

	/**
     * Lifecycle hook called after the view is initialized
     * Implements proper error handling and component state checking
     */
    ngAfterViewInit(): void {
        // Skip if component is already destroyed
        if (this.componentDestroyed) {
            return;
        }
        
        try {
            // Set up the editor configuration
            this.setEditorConfig();
            
            // Load component data
            this.loadData();
            
            // Configure grid based on language availability
            if (this.vari) {
                this.ncApprovalsGridConfig = this.getApprovalsGridConfig();
            } else {
                // Use managed subscription for language ready event
                this.createManagedSubscription(
                    this.tipSharedService.appDomain.on('LANGUAGE_READY'),
                    () => {
                        if (this.componentDestroyed) return;
                        
                        this.cdService.runInsideAngular(() => {
                            this.vari = this.tipSharedService.angularDataService.returnLanguage();
                            this.ncApprovalsGridConfig = this.getApprovalsGridConfig();
                            this.detectChanges();
                        });
                    },
                    'languageReadySubscription'
                );
            }
        } catch (error) {
            this.loggingService.error('Error in ngAfterViewInit:', error);
            
            // Handle error inside Angular zone
            this.cdService.runInsideAngular(() => {
                if (this.componentDestroyed) return;
                
                // Show error message to user
                this.warningMessage = 'Error initializing component. Please try again.';
                this.tipSharedService.messageDialogBoxService.show(
                    this.warningMessage, 
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
                
                // Update UI after error handling
                this.detectChanges();
            });
        }
	}

    /**
     * Loads data for the component with zone optimization and error handling
     * Implements pattern for race condition prevention with component state checking
     */
    /**
     * Loads data for the component with zone optimization and error handling
     * Implements pattern for race condition prevention with component state checking
     * Optimized to minimize zone transitions and change detection cycles
     */
    loadData(): void {
        // If component is already destroyed, don't proceed
        if (this.componentDestroyed) {
            return;
        }
        
        // Execute data loading outside Angular's zone for performance
        this.cdService.runOutsideAngular(() => {
            try {
                // Load initial data
                this.ncData = this.domain.getNcData();
                this.ncRecord = this.ncData.ncRecord;
                this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                this.ncPwAdmin = this.domain.getPwAdmin();
                
                // Queue for UI operations that will be performed in a single zone entry
                const uiActions = [];
                let shouldLoadApprovals = true;
                let shouldActivate = false;
                
                // Check supplier restriction (still in outside zone)
                if (!this.componentDestroyed && this.userData.restrictSupplier) {
                    this.getDefaultContacts();
                }
                
                // Check edit permissions (still in outside zone)
                if (!this.componentDestroyed && 
                    (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly())) {
                    this.setIsStatusViewOnly(false);
                }
                
                // Determine whether to activate based on NC record state (decide now, execute later)
                if ((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true) {
                    shouldActivate = true;
                } else if (this.domain.isNcUpdating || this.domain.isNcCreating) {
                    uiActions.push(() => {
                        this.showNcApprovalsWarning(this.vari[0].SAVE_IDENTIFICATION_FIRST);
                    });
                }
                
                // Perform lock check (still outside Angular zone)
                let lockPromise = Promise.resolve(null);
                
                if (!this.componentDestroyed && this.ncRecord) {
                    // Capture component state for race condition prevention
                    const componentState = {
                        isDestroyed: this.componentDestroyed
                    };
                    
                    lockPromise = this.checkRecordLockStatus(this.ncRecord.ncsn)
                        .then(data => {
                            // Skip if component was destroyed during async operation
                            if (componentState.isDestroyed) {
                                return;
                            }
                            
                            // Process lock check result (still outside Angular zone)
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    // Queue UI action for later execution
                                    uiActions.push(() => {
                                        this.tipSharedService.messageDialogBoxService.show(
                                            data.message, 
                                            this.enums.MESSAGE_DIALOG_BOX.OK
                                        );
                                    });
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.setIsStatusViewOnly(false);
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.isStatusViewOnly = true;
                                        const warningMessage = generateRecordLockInfoMessage(this.vari, data);
                                        uiActions.push(() => {
                                            this.tipSharedService.messageDialogBoxService.show(
                                                warningMessage, 
                                                this.enums.MESSAGE_DIALOG_BOX.OK
                                            );
                                        });
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.manageSubscription(
                                            "NC" + this.ncRecord.ncsn + this.userData.businessUnit, 
                                            this, 
                                            this.domain.topicSubscribers, 
                                            this.notificationService
                                        );
                                    }
                                }
                            }
                        })
                        .catch(error => {
                            // Skip if component was destroyed during async operation
                            if (componentState.isDestroyed) {
                                return;
                            }
                            
                            this.loggingService.error('Error checking record lock status:', error);
                            
                            // Queue error handling UI action for later execution
                            uiActions.push(() => {
                                this.warningMessage = 'Error checking record lock status. Please try again.';
                                this.tipSharedService.messageDialogBoxService.show(
                                    this.warningMessage, 
                                    this.enums.MESSAGE_DIALOG_BOX.OK
                                );
                            });
                        });
                }
                
                // When all async operations complete, process UI updates in a SINGLE zone entry
                lockPromise
                    .then(() => {
                        // Skip if component was destroyed
                        if (this.componentDestroyed) return;
                        
                        // Process all UI updates in a single Angular zone entry
                        this.cdService.runInsideAngular(() => {
                            if (this.componentDestroyed) return;
                            
                            try {
                                // Execute all queued UI actions
                                for (const action of uiActions) {
                                    action();
                                }
                                
                                // Load approvals if needed
                                if (shouldLoadApprovals && !this.componentDestroyed) {
                                    this.loadNCApprovalsGrid();
                                }
                                
                                // Activate the component if needed
                                if (shouldActivate && !this.componentDestroyed) {
                                    this.activate();
                                }
                                
                                // Trigger change detection ONCE at the end
                                this.detectChanges();
                            } catch (error) {
                                this.loggingService.error('Error finalizing data loading:', error);
                                
                                // Show error message to user
                                this.warningMessage = 'Error processing component data. Please try again.';
                                this.tipSharedService.messageDialogBoxService.show(
                                    this.warningMessage, 
                                    this.enums.MESSAGE_DIALOG_BOX.OK
                                );
                                
                                // Update UI after error handling
                                this.detectChanges();
                            }
                        });
                    })
                    .catch(error => {
                        // Final error handler
                        if (this.componentDestroyed) return;
                        
                        this.loggingService.error('Unhandled error in loadData:', error);
                        
                        // Handle error inside Angular zone
                        this.cdService.runInsideAngular(() => {
                            if (this.componentDestroyed) return;
                            
                            this.warningMessage = 'An unexpected error occurred. Please try again.';
                            this.tipSharedService.messageDialogBoxService.show(
                                this.warningMessage, 
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                            
                            // Update UI after error handling
                            this.detectChanges();
                        });
                    });
            } catch (error) {
                // Handle synchronous errors
                this.loggingService.error('Error in loadData:', error);
                
                // Handle error inside Angular zone
                this.cdService.runInsideAngular(() => {
                    if (this.componentDestroyed) return;
                    
                    this.warningMessage = 'Error loading data. Please try again.';
                    this.tipSharedService.messageDialogBoxService.show(
                        this.warningMessage, 
                        this.enums.MESSAGE_DIALOG_BOX.OK
                    );
                    
                    // Update UI after error handling
                    this.detectChanges();
                });
            }
        });
    }

    /**
     * Component activation with enhanced editor handling
     * Implements data-aware initialization pattern
     */
    activate(): void {
        super.activate();
        this.initAttachmentBars();
        this.ApprUserName = this.userData.loginId;
        
        if (this.ncRecord) {
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
            this.updateWithNcRecord(this.ncRecord);
            
            // Refresh editor content with any loaded data
            if (this.approvalComments && this.approvalComments.instance && this.ncData.descriptionText) {
                this.richTextEditorService.refreshContent(
                    this.approvalComments,
                    this.ncData.descriptionText,
                    { 
                        triggerChange: false,
                        componentDestroyed: this.componentDestroyed 
                    }
                );
            }
        }
        
        this.addApprovalGrp = false;
        
        if (this.ncRecord) {
            this.allowAccess();
            if (this.ncRecord.approvalMtsn) {
                this.loadCommentMemoText();
            }
        }
    }

    initAttachmentBars(): void {
        this.commentsAttachSettings = {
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

        this.updateCommentsAttachSettings = {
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

        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updateCommentsAttachSettings);
        this.domain.allAttachmentBarComponents = [ this.updateCommentsAttachment ];
    }

    allowAccess(): void {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.NCtsApprovals349) {
			this.tipSharedService.messageDialogBoxService.show(this.vari[0].NOT_AUTHORIZED_NC_WA, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.ncRecord.ncStatus != "WA") || (this.ncData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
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

    unlockRecord(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly;
    }

    getApprovalsGridConfig(): TipGridConfig<NcAppr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncApprovalsGridContainer);
        gridConfig.columns = this.ncApprovalsService.getApprovalsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (e.component) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.ncRowData = e.component.getSelectedRowsData()[0];
                    this.selectedRowData = this.ncRowData;
                } else if (keys.length > 0) {
                    this.ncRowData = e.component.getSelectedRowsData()[0];
                    this.selectedRowData = this.ncRowData;
                }
            }

            if (this.ncApprovalsGridData) {
                if (this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA") {
                    this.process(this.stateParams.canAutoProcess);
                }
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
			// Could not migrate, not sure what is the functionality
            // e.rowElement.addClass('myRow').data('keyValue', e.key); 
        };
		gridConfig.rowDragging = {
            allowReordering: this.ncPwAdmin.alwApprGroupAdd == "T" && !this.ncData.recordAlreadyLocked,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }
	
    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.ncApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.ncApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.ncApprovalsGridData[draggingIndex];
        const targetRowKey = this.ncApprovalsGridData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.ncApprovalsGridData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.ncApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
            this.ncApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.ncApprovalsGridData.splice(draggingIndex, 1);
            this.ncApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
            this.ncApprovalsGrid.getGridInstance().refresh();
            this.ncApprovalsGrid.getGridInstance().repaint();
            this.sortApprovals();
        }
    }

    /**
     * Loads approval data with optimized subscription handling and error management
     * Implements zone optimization and component state checking
     */
    loadNCApprovalsGrid(): void {
        // If component is already destroyed, don't proceed
        if (this.componentDestroyed) {
            return;
        }
        
        // Run outside Angular to prevent unnecessary change detection during data loading
        this.cdService.runOutsideAngular(() => {
            try {
                // Prepare request parameters
                let param: NcApprovalsListRequestDTO = {
                    "ncsn":         this.ncData.ncRecord.ncsn,
                    "businessUnit": this.userData.businessUnit,
                };
                
                // Use managed subscription pattern for better resource tracking
                this.createManagedSubscription(
                    this.ncApprovalsService.getNCApprovalsData(param),
                    {
                        next: (data) => {
                            // Skip if component was destroyed during async operation
                            if (this.componentDestroyed) {
                                return;
                            }
                            
                            // Process inside Angular zone for UI updates
                            this.cdService.runInsideAngular(() => {
                                if (this.componentDestroyed) return;
                                
                                try {
                                    if (data.message) {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else {
                                        // Update grid data
                                        this.ncApprovalsGridData = data.approvalsResponseDTO;
                                        this.getCurrentRevision(this.ncApprovalsGridData);
                                        this.changeSelection(this.ncApprovalsGridData);
                                    }
                                    
                                    // Update UI
                                    this.detectChanges();
                                } catch (error) {
                                    this.loggingService.error('Error processing approvals data:', error);
                                    
                                    // Show error to user
                                    this.warningMessage = 'Error loading approvals data. Please try again.';
                                    this.tipSharedService.messageDialogBoxService.show(
                                        this.warningMessage, 
                                        this.enums.MESSAGE_DIALOG_BOX.OK
                                    );
                                    this.detectChanges();
                                }
                            });
                        },
                        error: (error) => {
                            // Skip if component was destroyed during async operation
                            if (this.componentDestroyed) {
                                return;
                            }
                            
                            this.loggingService.error('Error loading approvals data:', error);
                            
                            // Process error inside Angular zone for UI updates
                            this.cdService.runInsideAngular(() => {
                                if (this.componentDestroyed) return;
                                
                                // Show error to user
                                this.warningMessage = 'Error loading approvals data. Please try again.';
                                this.tipSharedService.messageDialogBoxService.show(
                                    this.warningMessage, 
                                    this.enums.MESSAGE_DIALOG_BOX.OK
                                );
                                
                                // Update UI
                                this.detectChanges();
                            });
                        }
                    },
                    'loadNCApprovalsGrid subscription'
                );
            } catch (error) {
                this.loggingService.error('Error in loadNCApprovalsGrid:', error);
                
                // Handle error inside Angular zone
                this.cdService.runInsideAngular(() => {
                    if (this.componentDestroyed) return;
                    
                    // Show error message to user
                    this.warningMessage = 'Error preparing approvals data request. Please try again.';
                    this.tipSharedService.messageDialogBoxService.show(
                        this.warningMessage, 
                        this.enums.MESSAGE_DIALOG_BOX.OK
                    );
                    
                    // Update UI after error handling
                    this.detectChanges();
                });
            }
        });
    }

    changeSelection(ncApprovalsGridData: NcAppr[]): void {
        for (let record of ncApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = this.ncApprovalsGrid.getGridInstance();
                dataGrid.selectRows([record], false);
                dataGrid.refresh();
                break;
            }
        }
    }

    getCurrentRevision(data: NcAppr[]): void {
        let revisions = [];
        for (let i = 0; i < data.length; i++) {
            revisions.push(data[i].revision);
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.currentRevision = result;
    }

    /**
     * Loads comment memo text and updates editors
     * Uses the standardized rich text editor service for content updates
     */
    loadCommentMemoText(): void {
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            // Use managed subscription pattern for proper cleanup
            this.createManagedSubscription(
                this.ncApprovalsService.getMemoText(descriptionMemoReqDto),
                data => {
                    // Skip if component was destroyed during async operation
                    if (this.componentDestroyed) return;
                    
                    // Update the model
                    this.ncData.descriptionText = data.text;
                    this.previousComments = this.ncData.descriptionText;
                    
                    // Update editor content using the service
                    if (this.approvalComments && this.approvalComments.instance) {
                        this.richTextEditorService.refreshContent(
                            this.approvalComments, 
                            this.ncData.descriptionText || '',
                            { 
                                triggerChange: false,
                                componentDestroyed: this.componentDestroyed 
                            }
                        );
                    }
                    
                    // Trigger change detection
                    this.cdr.markForCheck();
                },
                'loadCommentMemoText subscription'
            );
        } else {
            this.ncData.descriptionText = '';
            this.previousComments = '';
            
            // Clear editor content using the service
            if (this.approvalComments && this.approvalComments.instance) {
                this.richTextEditorService.refreshContent(
                    this.approvalComments, 
                    '',
                    { 
                        triggerChange: false,
                        componentDestroyed: this.componentDestroyed 
                    }
                );
            }
            
            // Trigger change detection
            this.cdr.markForCheck();
        }
    }

    addMemoText(): void {
        this.previousComments = this.ncData.descriptionText;
        this.previousMemoAttachement = this.ncRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        super.lockNc(this.ncRecord.ncsn);
		showModal("#approvalCommentsModel");
    }

    saveComments(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let coRecordParams = lodash.cloneDeep(this.ncRecord);
            coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? dateToFrmtDateDetailed(coRecordParams.ncDateCreat) : null;
            coRecordParams.dueDate = coRecordParams.dueDate ? dateToFrmtDate(coRecordParams.dueDate) : null;
            let descriptionMemoReqDto: NCApprovalCommentsRequestDTO = {
                "ncsn":                this.ncRecord.ncsn,
                "approvalDescription": this.ncData.descriptionText,
                "approvalMtsn":        this.ncRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "ncRecord":            coRecordParams
            };
            this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
                .subscribe(data => {
                    this.ncRecord = data.ncRecord;
                    this.domain.ncData.ncRecord = this.ncRecord;
                    super.unlockNc(this.ncRecord.ncsn);
                    this.previousComments = this.ncData.descriptionText;
                    this.previousMemoAttachement = this.ncRecord.attachGrpAppr;
                    hideModal('#approvalCommentsModel');
                    this.updateDmWhereUsedList();
                });
        });
    }
    addRequirement(): void {
        super.lockNc(this.ncRecord.ncsn);
        this.addApprovalGrp = true;
		this.reassignFindForm.loadComponent()
            .then(element => {
                this.addApprovalGrp = true;
                element.showPersonApprovalFindForm(false);
            });
    }

    saveCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    /**
     * Processes the NC to next status with component state protection
     * Implements zone optimization and error handling
     * 
     * @param canAutoProcess Whether process can proceed automatically
     * @param processButtonPressed Whether process was triggered by user button press
     */
    process(canAutoProcess: boolean = false, processButtonPressed: boolean = false): void {
        // If component is already destroyed, don't proceed
        if (this.componentDestroyed) {
            return;
        }
        
        // Run outside Angular to prevent unnecessary change detection during processing
        this.cdService.runOutsideAngular(() => {
            try {
                if (canAutoProcess) {
                    // Collect approval data for validation
                    let approvedList = [];
                    for (let i = 0; i < this.ncApprovalsGridData.length; i++) {
                        if (this.ncApprovalsGridData[i].revision == this.ncRecord.ncRev) {
                            approvedList.push(this.ncApprovalsGridData[i].datetimeAppr);
                        }
                    }
                    
                    // Count unapproved items
                    let count = 0;
                    for (let j = 0; j < approvedList.length; j++) {
                        if (approvedList[j] == null) {
                            count = count + 1;
                        }
                    }
                    
                    // Process to next status if all items are approved
                    if (count == 0) {
                        // Run inside Angular for processing
                        this.cdService.runInsideAngular(() => {
                            if (this.componentDestroyed) return;
                            this.processToNextNcStatus();
                        });
                    } else if (processButtonPressed) {
                        // Show warning if button was pressed but not all items are approved
                        this.cdService.runInsideAngular(() => {
                            if (this.componentDestroyed) return;
                            
                            this.warningMessage = this.vari[0].ALL_RECORDS_MUST_BE_APPROVED;
                            this.tipSharedService.messageDialogBoxService.show(
                                this.warningMessage, 
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                            
                            // Update UI
                            this.detectChanges();
                        });
                    }
                }
            } catch (error) {
                this.loggingService.error('Error in process method:', error);
                
                // Handle error inside Angular zone
                this.cdService.runInsideAngular(() => {
                    if (this.componentDestroyed) return;
                    
                    // Show error message to user
                    this.warningMessage = 'Error during process. Please try again.';
                    this.tipSharedService.messageDialogBoxService.show(
                        this.warningMessage, 
                        this.enums.MESSAGE_DIALOG_BOX.OK
                    );
                    
                    // Update UI after error handling
                    this.detectChanges();
                });
            }
        });
    }

    processToNextNcStatus(): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.ncApprovalsService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
				this.showNcApprovalsWarning(data.message);
            } else {
                if (data.approvalGroup && data.approvalGroup.length > 0) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncApprovalsService.getApprovalData(params)
                            .subscribe(result => {
                                if (result.message) {
									this.showNcApprovalsWarning(result.message);
                                } else {
                                    this.loginIdGridData = result.loginIdList;
                                    if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
										this.approveStatus = "";
                                        showModal('#loginIdModal');
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
                                        this.processToNextStatus();
                                    }
                                }
                            });
                    }
                } else {
                    this.processToNextStatus();
                }
            }
        });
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
            this.ncApprovalsService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        if (this.vari[0][appData.message]) {
                            this.warningMessage = this.vari[0][appData.message];
                        } else {
                            this.warningMessage = appData.message;
                        }
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loginIdGridData = appData.loginIdList;
                        if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            this.doProcessToNextStatus = false;
							this.approveStatus = "";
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
        gridConfig.columns = this.ncApprovalsService.getLoginIdGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (e.component) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.setData(e.component.getSelectedRowsData()[0]);
                } else {
                    this.setData(e.component.getSelectedRowsData()[0]);
                }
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

    loginIdModalClickOk(): void {
        hideModal('#loginIdModal');
		if (!isNullOrEmpty(this.approveStatus)) {
			this.forceLoginIdModalClickOk();
		} else {
			this.ncRecord.ncWhoResp = this.assignToTemp;
			if (this.doProcessToNextStatus) {
				this.processToNextStatus();
			} else {
				super.setHeaderInfo(this.ncRecord);
				this.domain.isNcUpdating = true;
				super.saveNcData(this.ncRecord);
			}
		}
		this.approveStatus = "";
    }

    processToNextStatus(userAcceptedAllWarnings?: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                    this.ncRecord.ncsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "ncWhoResp":               this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings": userAcceptedAllWarnings
        };
        this.ncApprovalsService.processToNextNcStatus(params)
            .subscribe(data =>{
                if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL;
						this.showNcApprovalsWarning();
                    } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.warningMessage = data.message;
						this.showNcApprovalsWarning();
                    } else if (data.message && data.messageType == "WARNING") {
                        this.splittedWarningMsgs = data.message.split("%split%");
                        this.showNextSplittedWarningMessage();
                    } else {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
						this.showNcApprovalsWarning();
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
						this.showNcApprovalsWarning();
                    }
                    let reqParams: NonconformanceGetRequestDTO = {
                        "ncnumber":       this.ncRecord.ncnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           this.ncRecord.ncsn,
                        "siteCode":       this.ncRecord.siteCode,
                        "supplierNumber": this.ncRecord.ncSupplier,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.ncApprovalsService.getNcRecord(reqParams)
                        .subscribe(ncData => {
                            if (ncData.message) {
                                this.warningMessage = ncData.message;
								this.showNcApprovalsWarning();
                            } else {
                                this.domain.setNcData(ncData);
                                this.ncRecord = ncData.ncRecord;
                                this.updateWithNcRecord(this.ncRecord);
                                // Based on NC status change the state
                                this.changeState();
                            }
                        });
                }
            });
    }

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncRecord.ncStatus == 'WCL' && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WCA') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyCaPop == 'T' && this.ncType.typeCaPopup == 84) : false;
            super.navigateToPage( 'nccausecorrectiveaction' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
        if (this.domain.isShopFloorNc) {
            this.tipSharedService.appDomain.dispatchEvent('UPDATE_STEP_NC_STATUS');
        }
    }

    createNCApprovalGroup(newWhoResp: string,  approvalGroup: string): void {
        this.incrementOrd();
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "markNoNaAppr":               this.ncApprovalsGridData && this.ncApprovalsGridData.length > 0 ? "F" : "T",
            "isCreateApprovalGroup":      true,
            "ncWhoResp":                  this.userData.loginId
        };
        this.ncApprovalsService.createOrUpdateNcApproval(params).subscribe(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                this.showNcApprovalsWarning();
            } else {
                hideModal('#findAssigneeModel');
                this.ncData.ncRecord = data.ncRecord;
                this.updateWithNcRecord(this.ncData.ncRecord);
                super.unlockNc(this.ncRecord.ncsn);
                super.navigateToPage('ncapprovals', {}, true);
            }
        });
    }

    approvalGroupFindFormGridClickCancel(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    incrementOrd(): void {
        let orders = [];
        for (var i = 0; i < this.ncApprovalsGridData.length; i++) {
            orders.push(this.ncApprovalsGridData[i].asmntOrder);
        }
        orders.sort();
        let lastOrder = orders.slice(-1).pop();
        this.nextOrder = lastOrder + 1;
    }

    sortApprovals(): void {
        let sortApprovalsReqDto: NcSortApprovalRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncApprList":   this.ncApprovalsGridData
        };
        this.ncApprovalsService.sortApprovals(sortApprovalsReqDto)
            .subscribe(() => {
                this.loadNCApprovalsGrid();
            });
    }

    markNotApplicable(markedTrue: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!markedTrue) {
			let infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
			this.tipSharedService.messageDialogBoxService.show(infoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
					if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.markNotApplicable(true);
					} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
						this.unlockRecord();
					}
				});
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "N/A");
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.ncData.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.unlockNc(this.ncRecord.ncsn);
                        super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                        hideModal('#findAssigneeModel');
                    }
                });
        }
    }

    markAsApprove(clickedYes: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
                this.warningMessage = "This approval has already been marked.";
                this.showNcApprovalsWarning();
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.ncApprovalsService.validateApprovedGrp(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        } else {
                            if (data.isValid == true) {
                                //alert('Admin as approver');
                                let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.userData.loginId + " ?";
								this.showMarkAsApprovedMessage(markAsApprovalMsg);
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'ACC');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncApprPk) ? this.selectedRowData.ncApprPk.toString() : "");
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.asmntOrder) ? this.selectedRowData.asmntOrder.toString() : "");
                                    window.localStorage.setItem('revision', this.selectedRowData.revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', "true");
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncsn) ? this.selectedRowData.ncsn.toString() : "");
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    super.unlockNc(this.ncRecord.ncsn);
                                    window.open("../saml/login", '_blank');
									showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeApprovalModel');
                            }
                        }
                    });
            }
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "ACC",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "ACC");
                        } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                            let warningMessage = this.vari[0][data.message];
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsApprove(true);
                                        };
                                        showModal('#changeLoginModel');
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                    }
                });
        }
    }

    changeLogin(): void {
        hideModal('#changeLoginModel');
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            showModal('#changeLoginModel');
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
                        hideModal('#changeLoginModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            let action = this.forceLoginChange;
                            this.forceLoginChange = null;
                            if (action) {
                                action();
                            }
                        } else {
                            this.apprModelClear();
                            showModal('#changeLoginModel');
                        }
                    }
                });
        }
    }

    getApprovalData(record: string, status: string): void {
        let self = this;
        let params: ApprovalGroupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": record
        };
        this.ncApprovalsService.getApprovalData(params)
            .subscribe(appData =>  {
                if (appData.message) {
                    if (self.vari[0][appData.message]) {
                        self.warningMessage = self.vari[0][appData.message];
                    } else {
                        self.warningMessage = appData.message;
                    }
                    this.showNcApprovalsWarning();
                } else {
                    this.loginIdGridData = appData.loginIdList;
                    if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                        if (status === "ACC" || status === "REJ" || status === "N/A") {
							this.approveStatus = status;
                            showModal('#loginIdModal');
                        }
                    } else {
                        if (status === "ACC") {
                            this.markAsApprove(true, record);
                        } else if (status === "REJ") {
                            this.markAsReject(true, record);
                        } else if (status === "N/A") {
                            this.markNotApplicable(true, record);
                        }
                    }
                }
            });
    }

    loginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.ncRecord.ncsn);
        hideModal('#loginIdModal');
    }

    forceLoginIdModalClickOk(): void {
		switch (this.approveStatus) {
			case "ACC":
				this.markAsApprove(true, this.assignToTemp);
				break;
			case "REJ":
				this.markAsReject(true, this.assignToTemp);
				break;
			case "N/A":
				this.markNotApplicable(true, this.assignToTemp);
				break;
		}
    }

    //copyed functionality not ideal but works for now
    markAsReject(clickedYes: boolean = false, approvalGroup: string = ""): void {
        //alert('Entering to Mark As Reject');
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
                this.warningMessage = "This approval has already been marked.";
                this.showNcApprovalsWarning();
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.ncApprovalsService.validateApprovedGrp(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        } else {
                            if (data.isValid == true) {
                                let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
								this.showMarkAsRejectMessage(markAsRejectMsg);
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'REJ');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncApprPk) ? this.selectedRowData.ncApprPk.toString() : "");
                                    window.localStorage.setItem('asmntOrder', (this.selectedRowData && this.selectedRowData.asmntOrder) ? this.selectedRowData.asmntOrder.toString() : "");
                                    window.localStorage.setItem('revision', this.selectedRowData.revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', "true");
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('ncsn', (this.selectedRowData && this.selectedRowData.ncsn) ? this.selectedRowData.ncsn.toString() : "");
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    window.open("../saml/login", '_blank');
									showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeRejectModel');
                            }
                        }
                    });
            }
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "REJ",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(this.selectedRowData.presp, "REJ");
                        } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                            let warningMessage = this.vari[0][data.message];
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsReject(true);
                                        };
                                        showModal('#changeLoginModel');
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.navigateToPage('ncapprovals', {}, true);
                    }
                });
        }
    }

    changeAppr(): void {
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
                        hideModal('#changeApprovalModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
							hideModal('#changeApprovalModel');
                            let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
							this.showMarkAsApprovedMessage(markAsApprovalMsg);
                        } else {
                            this.apprModelClear();
                            showModal('#changeApprovalModel');
                        }
                    }
                });
        }
    }

    changeRej(): void {
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
						hideModal('#changeRejectModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            hideModal('#changeRejectModel');
							let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
							this.showMarkAsRejectMessage(markAsRejectMsg);
                        } else {
                            this.apprModelClear();
                            showModal('#changeRejectModel');
                        }
                    }
                });
        }
    }

    apprModelClear(): void {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // Clean up service subscriptions
        this.ncApprovalsService.cleanup();
        
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {

                    let goingToState = transitionInfo.goingToState;
                    if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                        return false;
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
					if (this.commentsAttachSettings.viewingDoc || this.updateCommentsAttachSettings.viewingDoc) {
						this.commentsAttachSettings.viewingDoc = false;
						this.updateCommentsAttachSettings.viewingDoc = false;
					}
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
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

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncApprovalsService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    this.showNcApprovalsWarning();
                } else {
                    this.domain.defaultContacts = [];
                    if (data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    saveData(): void {
        this.checkFromState();
    }

    checkFromState(): void {
        if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
            this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
        } else if (this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate") {
            this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate');
        } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
            this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

	drilldownApprovedBy(index: number): void {
        let datagrid = this.ncApprovalsGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].TRANSACTED_BY, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.approvedby,
					businessUnit: data.businessUnit
				});
            });
		}
    }

	drilldownRespFor(index: number): void {
        let datagrid = this.ncApprovalsGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].RESP_FOR_APPROVAL, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.presp,
					businessUnit: data.businessUnit
				});
            });
		}
    }

    clearComments(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.ncData.descriptionText = this.previousComments;
            this.ncRecord.attachGrpAppr = this.previousMemoAttachement;
        });
    }

    /**
     * Sets up editor configuration with data-aware initialization
     * Uses the standardized RichTextEditorService with data loading safety
     */
    setEditorConfig(): void {
        try {
            // Use data-aware initialization to prevent race conditions
            if (this.approvalComments) {
                this.richTextEditorService.initializeWhenDataReady({
                    editor: this.approvalComments,
                    options: {
                        usagePattern: EditorUsagePattern.COMMENTS,
                        height: 200,
                        debounceTime: this.editorDebounceTime,
                        skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                        onContentReady: () => {
                            // Check if component is still alive before updating UI
                            if (this.componentDestroyed) return;
                            
                            // Mark for change detection only when content is ready
                            this.cdr.markForCheck();
                        },
                        onContentChanged: (content) => {
                            // Only update if component is still active
                            if (this.componentDestroyed) return;
                            
                            // Sanitize content before saving to model
                            if (content !== null && content !== undefined) {
                                const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                                if (sanitizedContent !== null) {
                                    // Use type assertion to handle string indexing
                                    this.approvalCommentsModel = sanitizedContent;
                                    // Notify of data modification
                                    this.dataModified();
                                }
                            }
                        }
                    },
                    isDataLoaded: this.ncRecord != null,
                    onInitialized: (editor) => {
                        // Mark component for change detection after initialization
                        if (!this.componentDestroyed) {
                            this.cdr.markForCheck();
                        }
                    },
                    onError: (error) => {
                        this.loggingService.error('Error initializing approval comments editor', error);
                    }
                });
            }
            
            // Use data-aware initialization for instruction comments
            if (this.instructionComments) {
                this.richTextEditorService.initializeWhenDataReady({
                    editor: this.instructionComments,
                    options: {
                        usagePattern: EditorUsagePattern.COMMENTS,
                        height: 200,
                        debounceTime: this.editorDebounceTime,
                        skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                        onContentReady: () => {
                            // Check if component is still alive before updating UI
                            if (this.componentDestroyed) return;
                            
                            // Mark for change detection only when content is ready
                            this.cdr.markForCheck();
                        },
                        onContentChanged: (content) => {
                            // Only update if component is still active
                            if (this.componentDestroyed) return;
                            
                            // Sanitize content before saving to model
                            if (content !== null && content !== undefined) {
                                const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                                if (sanitizedContent !== null) {
                                    // Use type assertion to handle string indexing
                                    this.instructionCommentsModel = sanitizedContent;
                                    // Notify of data modification
                                    this.dataModified();
                                }
                            }
                        }
                    },
                    isDataLoaded: this.ncRecord != null,
                    onInitialized: (editor) => {
                        // Mark component for change detection after initialization
                        if (!this.componentDestroyed) {
                            this.cdr.markForCheck();
                        }
                    },
                    onError: (error) => {
                        this.loggingService.error('Error initializing instruction comments editor', error);
                    }
                });
            }
        } catch (error) {
            this.loggingService.error('Error setting up editor configuration', error);
        }
    }

	showNcApprovalsWarning(message?: string): void {
		this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
			this.unlockRecord();
		});
	}

	showMarkAsApprovedMessage(markAsApprovalMsg: string): void {
		this.tipSharedService.messageDialogBoxService.show(markAsApprovalMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.markAsApprove(true);
				} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
					this.unlockRecord();
				}
			});
	}

	showMarkAsRejectMessage(markAsApprovalMsg: string): void {
		this.tipSharedService.messageDialogBoxService.show(markAsApprovalMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.markAsReject(true);
				} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
					this.unlockRecord();
				}
			});
	}

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs?.length) {
            this.warningMessage = this.splittedWarningMsgs[0];
            this.showSplittedWarningYesNo();
        } else {
            this.processToNextStatus(true);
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
        this.updateCommentsAttachment.settings.prevAttachGrp = this.updateCommentsAttachment.settings.attachmentGrp;
        this.updateCommentsAttachment.settings.attachmentGrp = this.ncRecord.attachGrpAppr;
        this.updateCommentsAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Approval Comments", this.ncRecord.ncsn);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.updateCommentsAttachment]);
    }
}