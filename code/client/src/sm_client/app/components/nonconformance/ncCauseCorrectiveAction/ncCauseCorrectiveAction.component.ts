
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { Observable, Observer, Subscription } from "rxjs";
import lodash from "lodash";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { ChangeDetectionService } from "src/sm_client/app/utils/performance/change-detection.service";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import NonconformanceService from "../nonconformance.service";
import { ExtendedNonconformanceDTO, ExtendedStringCodes, GCaCodeExtended, GCauseCodesExtended, NcLineItem, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NcCauseCorrectiveActionService } from "./ncCauseCorrectiveAction.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { NclineCListDTO } from "src/sm_client/app/common/dataservice/dto/nclineCListDTO.model";
import { NcLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { NcProcessToNextStatusResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusResponseDTO.model";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { StateParams } from "@uirouter/core";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "../../common/enums-angular";
import { PopupAdditionalParamsType } from "../../tipBasicComponents/tip-popup/tip-popup.component";

@Component({
    selector: 'nc-cause-corrective-action',
    templateUrl: './ncCauseCorrectiveAction.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcCauseCorrectiveActionComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    /** Flag to track component destruction state */
    private isComponentDestroyed: boolean = false;
    
    /** Array to track active timers for proper cleanup */
    private cleanupTimers: number[] = [];
    
    /** Array to track active subscriptions for proper cleanup */
    private subscriptions: Subscription[] = [];

	@ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
	@ViewChild('loginIdGrid') loginIdGrid: GridComponent;
    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    isScreenViewOnly: boolean;
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    doProcessToNextStatus: boolean;
    assignToTemp: string;
    isCreateApprovalGroup: boolean;
    canEditWithoutReverse: boolean;
    canEditThisStatus: boolean;
    continueWithoutSaving: boolean;
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
	causeAttachSettings: TipAttachmentSettings;
	correctiveActionAttachSettings: TipAttachmentSettings;
    ncDescAttachmentSettings: TipAttachmentSettings;

	stateName: string;
	processClick: boolean = false;
	loginIdGridContainer: string = 'loginIdContainer';
	currentLetterScope: {currentNumber?: number; letterHighest?: string;} = {"currentNumber": 0, "letterHighest": "A"};
	screenPerm: boolean;
	hasDependency: boolean = true;
	dataLoading: boolean;
	generalView: TipQaUiElement[] = [];
	ncDomainData: ExtendedNonconformanceDTO;
	ncLineItemOrig: NcLineItem;
	isStatusViewOnly: boolean;
    origIdx: number;
    nextStatusAssignee: string;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    zoomElement: TipQaUiElement;
    splittedWarningMsgs: string[];
    stateParams: StateParams;
    ncLineItemCauseCodesList: GCauseCodesExtended[];

	constructor(
        public domain: NonconformanceDomain, 
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService, 
        public ncTypeSetupDomain: NcTypeSetupDomain,
        public nonconformanceService: NonconformanceService,
        private ncCaCoService: NcCauseCorrectiveActionService,
        private cdr: ChangeDetectorRef,
        private cdService: ChangeDetectionService
    ) {
		super('ncCauseCorrectiveAction', domain, tipSharedService, notificationService, nonconformanceService);
		
        this.siState = this.domain.getSiStateData();
        this.screenPerm =  this.userData.menuAccessMap.NCtsCauseCorrect349 && this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'E';
        this.ncLineItem = {};
        this.isFromNcUIConfig = false;
        this.domain.defaultContacts = [];
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.domain.updateNcType = this.updateNcType.bind(this);
	}

	ngOnInit(): void {		
		super.onInit();
        this.isScreenViewOnly = false;
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
            this.setLanguageFromUiConfiguration();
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

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            this.saveData(false,true);
        });

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        if (this.tipSharedService.uiRouter.globals.params.reverse) {
            this.handleReverse();
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.tipSharedService.uiRouter.stateService.go(this.stateName, {}, {"reload": this.stateName});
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
        // Skip if component is already destroyed
        if (this.isComponentDestroyed) return 0;
        
        const timerId = setTimeout(() => {
            // Check component state before executing callback
            if (this.isComponentDestroyed) return;
            
            // Execute the callback
            callback();
            
            // Self-cleanup from tracking array when timer completes
            const index = this.cleanupTimers.indexOf(timerId);
            if (index !== -1) {
                this.cleanupTimers.splice(index, 1);
            }
        }, delay);
        
        // Add to tracking array for cleanup during component destruction
        this.cleanupTimers.push(timerId);
        
        if (description) {
            console.debug(`Created managed timeout [${timerId}]: ${description}`);
        }
        
        return timerId;
    }
    
    /**
     * Creates a managed subscription that is automatically tracked and cleaned up when component is destroyed
     * @param observable The observable to subscribe to
     * @param observer The observer object with next, error, and complete handlers
     * @param description Optional description for debugging
     * @returns The subscription, automatically tracked for cleanup
     */
    private createManagedSubscription<T>(
        observable: Observable<T>, 
        observer: Partial<Observer<T>>, 
        description?: string
    ): Subscription {
        // Skip if component is already destroyed
        if (this.isComponentDestroyed) {
            console.debug('Component already destroyed, skipping subscription');
            return new Subscription(); // Return a dummy subscription
        }
        
        // Create enhanced observer with safety checks
        const safeObserver: Partial<Observer<T>> = {
            next: (value: T) => {
                // Skip if component is destroyed
                if (this.isComponentDestroyed) return;
                
                // Call original next handler if provided
                if (observer.next) {
                    observer.next(value);
                }
            },
            error: (error: any) => {
                // Always log the error, even if component is destroyed
                console.error(`Error in subscription${description ? ' [' + description + ']' : ''}:`, error);
                
                // Call original error handler if provided
                if (observer.error && !this.isComponentDestroyed) {
                    observer.error(error);
                }
            },
            complete: () => {
                // Call original complete handler if provided
                if (observer.complete && !this.isComponentDestroyed) {
                    observer.complete();
                }
            }
        };
        
        // Create and track the subscription
        const subscription = observable.subscribe(safeObserver);
        this.subscriptions.push(subscription);
        
        if (description) {
            console.debug(`Created managed subscription: ${description}`);
        }
        
        return subscription;
    }
    
    /**
     * Safely triggers change detection only if the component is not destroyed
     * @returns true if change detection was triggered, false if component was destroyed
     */
    private detectChanges(): boolean {
        if (!this.isComponentDestroyed) {
            try {
                this.cdr.detectChanges();
                return true;
            } catch (err) {
                console.error('Error triggering change detection:', err);
                return false;
            }
        }
        return false;
    }

	ngOnDestroy(): void {
		// Mark component as destroyed FIRST to prevent race conditions
        this.isComponentDestroyed = true;
        
        // Clean up any pending timers
        if (this.cleanupTimers.length > 0) {
            console.debug(`Cleaning up ${this.cleanupTimers.length} timers on component destruction`);
            this.cleanupTimers.forEach(timerId => {
                clearTimeout(timerId);
            });
            this.cleanupTimers = [];
        }
        
        // Clean up any subscriptions
        if (this.subscriptions.length > 0) {
            console.debug(`Cleaning up ${this.subscriptions.length} subscriptions on component destruction`);
            this.subscriptions.forEach(subscription => {
                if (subscription && !subscription.closed) {
                    subscription.unsubscribe();
                }
            });
            this.subscriptions = [];
        }
        
        // Clean up service subscriptions
        if (this.ncCaCoService && typeof this.ncCaCoService.cleanup === 'function') {
            this.ncCaCoService.cleanup();
        }
        
		super.onDestroy();
	}
	
	ngAfterViewInit(): void {
        if (this.isFromNcUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("NCCauseParentId", false);
        }
        this.setIsStatusViewOnly(false);
        this.loadData();
	}

	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    /**
     * Loads component data with optimization for change detection
     */
    loadData(): void {
        // Optimized operation with proper change detection
        this.cdService.optimizedOperation(this.cdr, () => {
            // Skip if component is already destroyed
            if (this.isComponentDestroyed) return;
            
            // Set loading state
            this.dataLoading = true;
            this.detectChanges();
            
            try {
                // Run data retrieval operations
                this.ncData = this.domain.getNcData();
                this.ncRecord = this.ncData.ncRecord;
                this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                this.ncPwAdmin = this.domain.getPwAdmin();
                
                // Get supplier contacts if needed
                if (this.userData.restrictSupplier) {
                    this.getDefaultContacts();
                }
                
                // Process record or show message
                if ((this.ncRecord && this.ncRecord.ncsn) || this.isFromNcUIConfig) {
                    this.activate();
                } else {
                    if (this.domain.isNcUpdating || this.domain.isNcCreating) {
                        this.tipSharedService.messageDialogBoxService.show(
                            this.vari[0].SAVE_IDENTIFICATION_FIRST, 
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    }
                }
                
                // Use managed timeout for resetting loading state
                this.createManagedTimeout(() => {
                    // Skip if component destroyed
                    if (this.isComponentDestroyed) return;
                    
                    this.dataLoading = false;
                    this.detectChanges();
                }, 250, 'Reset dataLoading flag');
                
            } catch (error) {
                console.error('Error in loadData:', error);
                
                // Ensure loading state is reset even in case of error
                this.createManagedTimeout(() => {
                    if (!this.isComponentDestroyed) {
                        this.dataLoading = false;
                        this.detectChanges();
                    }
                }, 250, 'Reset dataLoading flag (error recovery)');
            }
        });
    }

    activate (): void {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNcDomainData();
        this.updateViews();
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
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView, this.updateNcType.bind(this));

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars(): void {
        this.causeAttachSettings = {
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
        this.correctiveActionAttachSettings = {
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

         this.setupAttachBars(this.causeAttachSettings);
         this.setupAttachBars(this.correctiveActionAttachSettings);
         this.setupAttachBars(this.ncDescAttachmentSettings);
    }

    setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], NCDrawerView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(NCDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    dataModified(): void {
        if (this.ncRecord.ncsn && !this.dataLoading) {
            this.domain.isNcUpdating = true;
            this.lockNcRecord(this.ncRecord.ncsn);
        }
    }

    caCodeModified(): void {
        this.dataModified();
        if (this.ncType.ncShowCcDesc == 'T' && this.ncLineItem.caCode != '') {
            this.getCauseCodeDesc();
        }
    }

    corrCodeModified(): void {
        this.dataModified();
        if (this.ncType.ncShowCaDesc == 'T' && this.ncLineItem.corrCode != '') {
            this.getCorrCodeDesc();
        }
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
                "zoomMemoEvent":           this.openZoomMemoFormCaCo.bind(this),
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

        this.popupView = [];

        this.generalView = [
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.ncLineItem,
                "dataSourceName":"ncLineItem",
                "bindValue":      "ncLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.currentLetterScope,
                "dataSourceName":"currentLetterScope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "datetime",
                "showSeconds":    true,
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource": 	  this.ncLineItem,
                "dataSourceName":"ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "causeCodeList",
                "bindValue":               "caCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":     	   this.caCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "corrCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "correctCodeList",
                "bindValue":               "corrCode",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEvent":           this.corrCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettings":      this.causeAttachSettings,
                "attachmentSaveEvent":     this.saveCauseAttachments.bind(this),
                "ngChangeEvent":           this.updateCauseDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoFormCaCo.bind(this),
                "helpdoc_key":             "CAUSE_DESCRIPTION"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":          	   this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettings":      this.correctiveActionAttachSettings,
                "attachmentSaveEvent":     this.saveCorrectiveActionAttachments.bind(this),
                "ngChangeEvent":           this.updateCorrectiveActionDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoFormCaCo.bind(this),
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            },

        ];

        if (this.isFromNcUIConfig && this.ncTypeSetupDomain) {
            [ ...this.generalView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNcDomainData(): void {
        this.bindDataToScreen();
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen(): void {
        this.ncDomainData = this.domain.getNcData();
        let currentLetter = 'A';
        if (this.domain.currentSelectedLetter) {
            currentLetter = this.domain.currentSelectedLetter;
        }
        this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, currentLetter);
        if (!objectIsEmpty(this.ncLineItem)) {
            this.currentLetterScope.currentNumber = this.getNumberFromLetter(this.ncLineItem.ncLetter);
            this.currentLetterScope.letterHighest = this.getHighestNCLine(this.ncDomainData.nclinesCaCo).ncLetter;
            this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        }
        this.updateWithNcRecord(this.ncDomainData.ncRecord);
        //If user is coming from NC Type then don't worry about the NC data
        if (this.ncRecord) {
            this.checkModifyNclineC();
        }
        this.loadUILayoutCaCo();
    }

    populateCodes(): void {
        this.ncLineItem.causeCodeList = [];
        if (this.ncDomainData.ncCauseCodes) {
            this.ncLineItem.causeCodeList = this.ncDomainData.ncCauseCodes.filter(row => row.ncTraceCauseScr === "T") ;
            this.ncLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            this.ncLineItem.causeCodeList.unshift({"causeCode": ""});
        
            this.addDeletedItemToListIfSelected(this.ncLineItem, 'causeCodeList', 'caCode', ['causeCode']);
            let selectedCauseCode: GCauseCodesExtended = this.ncLineItem.causeCodeList.find(x => x.causeCode == this.ncLineItem.caCode);
            if (selectedCauseCode && isNullOrUndefined(selectedCauseCode.causeLongDesc)) {
                selectedCauseCode.causeLongDesc = this.ncDomainData.allNcCauseCodes?.find(x => x.causeCode == this.ncLineItem.caCode)?.causeLongDesc;
            }

           this.ncLineItemCauseCodesList = this.ncLineItem.causeCodeList
        }

        this.ncLineItem.correctCodeList = [];
        if (this.ncDomainData.ncCaCodes) {
            this.ncLineItem.correctCodeList =  lodash.cloneDeep(this.ncDomainData.ncCaCodes);
            this.ncLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
            this.ncLineItem.correctCodeList.unshift({"correctCode": ""});
        }

        this.addDeletedItemToListIfSelected(this.ncLineItem, 'correctCodeList', 'corrCode', ['correctCode']);
        let selectedCaCode: GCaCodeExtended = this.ncLineItem.correctCodeList.find(x => x.correctCode == this.ncLineItem.corrCode);
        if (selectedCaCode && isNullOrUndefined(selectedCaCode.correctLongDesc)) {
            selectedCaCode.correctLongDesc = this.ncDomainData.allNcCaCodes?.find(x => x.correctCode == this.ncLineItem.corrCode)?.correctLongDesc;
        }

        this.ncLineItem.subtierSupplierList = [];
        if (this.ncDomainData.subtierSuppliers) {
            let obj : ExtendedStringCodes = {};
            obj.id = obj.name = "";
            this.ncLineItem.subtierSupplierList.push(obj);
            for (let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++) {
                obj.id = obj.name = this.ncDomainData.subtierSuppliers[i];
                this.ncLineItem.subtierSupplierList.push(obj);
            }
            this.ncLineItem.subtierSupplierList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }

        this.addDeletedItemToListIfSelected(this.ncLineItem, 'subtierSupplierList', 'subtierSupplier', ['name', 'id'])
    }

    /**
     * Saves data for the NC Cause Corrective Action
     * Implements optimized async pattern with error handling and zone management
     * 
     * @param cleanup Whether to perform cleanup after saving
     * @param shouldCheckAutoDisplay Whether to check for auto display popup after saving
     * @returns Promise that resolves when save is complete
     */
    saveData(cleanup: boolean = false, shouldCheckAutoDisplay?: boolean): Promise<void> {
        // If component is already destroyed, don't proceed
        if (this.isComponentDestroyed) {
            return Promise.resolve();
        }
        
        // Run outside Angular to prevent unnecessary change detection
        return new Promise<void>((resolve, reject) => {
            this.cdService.runOutsideAngular(() => {
                try {
                    // Clone data to avoid mutation issues
                    let ncLineList = lodash.cloneDeep(this.ncDomainData.nclinesCaCo);
                    
                    // Mark items that are being updated
                    for (let i = 0; i < ncLineList.length; i++) {
                        if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter) {
                            ncLineList[i].isLetterUpdating = "T";
                        }
                    }
                    
                    // Prepare request parameters
                    let params: NclineCListDTO = {
                        "ncLineCList":  ncLineList,
                        "ncsn":         this.ncRecord.ncsn,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    
                    // Clear memo text
                    this.domain.clearMemoText();
                    
                    // Handle cleanup case
                    if (cleanup) {
                        // Check for component destruction before proceeding
                        if (!this.isComponentDestroyed) {
                            super.saveAndCleanup(params, cleanup);
                        }
                        resolve();
                        return;
                    }
                    
                    // Save data using managed observable
                    this.createManagedSubscription(
                        this.ncCaCoService.saveCaCoForNc(params),
                        {
                            next: (data) => {
                                // Component might have been destroyed during the async operation
                                if (this.isComponentDestroyed) {
                                    resolve();
                                    return;
                                }
                                
                                try {
                                    // Check for error message in response
                                    let message = data.message;
                                    if (message) {
                                        // Run inside Angular for UI updates
                                        this.cdService.runInsideAngular(() => {
                                            if (this.isComponentDestroyed) return;
                                            
                                            if (message.indexOf("exception") >= 0) {
                                                this.warningMessage = message;
                                            } else {
                                                this.warningMessage = this.vari[0][message];
                                            }
                                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                            
                                            // Ensure UI is updated after showing message
                                            this.detectChanges();
                                            resolve();
                                        });
                                    } else {
                                        // Update DM where used list
                                        this.updateDmWhereUsedList();
                                        
                                        // Get document revision
                                        let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineCList);
                                        
                                        // Save custom elements data
                                        this.saveCustomElementsData(this.ncLineItem.ncLetter, null, null, docRevision).then(() => {
                                            // Check for component destruction again after nested async operation
                                            if (this.isComponentDestroyed) {
                                                resolve();
                                                return;
                                            }
                                            
                                            // Run inside Angular for UI updates
                                            this.cdService.runInsideAngular(() => {
                                                if (this.isComponentDestroyed) {
                                                    resolve();
                                                    return;
                                                }
                                                
                                                try {
                                                    // Update domain data and UI
                                                    this.ncDomainData.nclinesCaCo = data.ncLineCList;
                                                    this.domain.lineItemUpdated = true;
                                                    super.ncDataWasSaved();
                                                    this.dataLoading = true;
                                                    this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope.currentNumber));
                                                    this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                                                    this.checkModifyNclineC();
                                                    this.updateViews();
                                                    this.resetMemoTextFlags();
                                                    
                                                    if (!this.processClick) {
                                                        this.checkFromState();
                                                    }
                                                    
                                                    // Check for auto display popup if requested
                                                    if (shouldCheckAutoDisplay) {
                                                        this.checkAutoDisplayPopup();
                                                    }
                                                    
                                                    // Use managed timeout instead of setTimeout
                                                    this.createManagedTimeout(() => {
                                                        this.dataLoading = false;
                                                        this.detectChanges();
                                                    }, 250, 'reset dataLoading flag');
                                                    
                                                    // Ensure UI is updated
                                                    this.detectChanges();
                                                    resolve();
                                                } catch (innerError) {
                                                    console.error('Error updating UI after saving CaCo data:', innerError);
                                                    this.dataLoading = false;
                                                    this.detectChanges();
                                                    reject(innerError);
                                                }
                                            });
                                        }).catch(elemError => {
                                            // Handle errors in saveCustomElementsData
                                            console.error('Error saving custom elements data:', elemError);
                                            this.cdService.runInsideAngular(() => {
                                                if (!this.isComponentDestroyed) {
                                                    this.dataLoading = false;
                                                    this.detectChanges();
                                                }
                                                reject(elemError);
                                            });
                                        });
                                    }
                                } catch (error) {
                                    console.error('Error processing saveCaCoForNc response:', error);
                                    this.cdService.runInsideAngular(() => {
                                        if (!this.isComponentDestroyed) {
                                            this.dataLoading = false;
                                            this.detectChanges();
                                        }
                                        reject(error);
                                    });
                                }
                            },
                            error: (error) => {
                                console.error('Error in saving CaCo data:', error);
                                this.cdService.runInsideAngular(() => {
                                    if (!this.isComponentDestroyed) {
                                        this.dataLoading = false;
                                        this.detectChanges();
                                    }
                                    reject(error);
                                });
                            }
                        },
                        'saveCaCoForNc subscription'
                    );
                } catch (error) {
                    console.error('Error preparing save data:', error);
                    this.cdService.runInsideAngular(() => {
                        if (!this.isComponentDestroyed) {
                            this.dataLoading = false;
                            this.detectChanges();
                        }
                        reject(error);
                    });
                }
            });
        });
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyCaPop == 'T') ? true : false;
        if (isAutoDisplayPopup) {
            this.openPopup(this.ncType.typeCaPopup);
        }
    }
    checkFromState(): void {
        if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
            this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
        }
    }

    /**
     * Sets the active record based on the provided index
     * Implements optimized pattern with proper error handling and component destruction checks
     * 
     * @param index The index of the record to set as active
     */
    setActiveRecord(index: number): void {
        // If component is already destroyed, don't proceed
        if (this.isComponentDestroyed) {
            return;
        }
        
        // No need to hit the server if we can't edit the data
        if (this.isStatusViewOnly) {
            // Run inside Angular zone for UI updates
            this.cdService.runInsideAngular(() => {
                if (this.isComponentDestroyed) return;
                
                try {
                    this.currentLetterScope.currentNumber = index;
                    this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope.currentNumber));
                    this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                    this.domain.currentSelectedLine = -1;
                    this.loadCustomElementsData(this.ncLineItem.ncLetter);
                    this.checkModifyNclineC();
                    this.updateViews();
                    this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                    this.detectChanges();
                } catch (error) {
                    console.error('Error setting active record in view-only mode:', error);
                }
            });
        } else {
            // Capture current component state for race condition prevention
            const isDestroyed = this.isComponentDestroyed;
            
            // Save data before switching records
            this.saveData()
                .then(() => {
                    // Check if component was destroyed during async operation
                    if (isDestroyed || this.isComponentDestroyed) {
                        return;
                    }
                    
                    // Run inside Angular zone for UI updates
                    this.cdService.runInsideAngular(() => {
                        if (this.isComponentDestroyed) return;
                        
                        try {
                            this.currentLetterScope.currentNumber = index;
                            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope.currentNumber));
                            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                            this.domain.currentSelectedLine = -1;
                            this.loadCustomElementsData(this.ncLineItem.ncLetter);
                            this.checkModifyNclineC();
                            this.updateViews();
                            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                            this.detectChanges();
                        } catch (error) {
                            console.error('Error setting active record after save:', error);
                        }
                    });
                })
                .catch(error => {
                    // Handle any save errors
                    console.error('Error during save in setActiveRecord:', error);
                    
                    // Check if component was destroyed during async operation
                    if (isDestroyed || this.isComponentDestroyed) {
                        return;
                    }
                    
                    // Still try to update UI with error state
                    this.cdService.runInsideAngular(() => {
                        if (!this.isComponentDestroyed) {
                            this.warningMessage = 'Error saving data. Please try again.';
                            this.tipSharedService.messageDialogBoxService.show(
                                this.warningMessage, 
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                            this.detectChanges();
                        }
                    });
                });
        }
    }

    clickPrevious(): void {
        if (this.currentLetterScope.currentNumber <= 0) {
            return;
        }
        let index = this.currentLetterScope.currentNumber - 1;
        this.setActiveRecord(index);
    }

    clickNext(): void {
        if (this.currentLetterScope.currentNumber < 0 || this.currentLetterScope.currentNumber >= 701 || this.currentLetterScope.currentNumber >= this.getNumberFromLetter(this.currentLetterScope.letterHighest)) {
            return;
        }
        let index = this.currentLetterScope.currentNumber + 1;
        this.setActiveRecord(index);
    }

    clickFirst(): void {
        if (this.currentLetterScope.currentNumber <= 0) {
            return;
        }
        this.setActiveRecord(0);
    }

    clickLast(): void {
        if (this.currentLetterScope.currentNumber < 0 || this.currentLetterScope.currentNumber == 701 || this.currentLetterScope.currentNumber == this.getNumberFromLetter(this.currentLetterScope.letterHighest)) {
            return;
        }
        let index = this.getNumberFromLetter(this.currentLetterScope.letterHighest);
        this.setActiveRecord(index);
    }

    clickCancel(): void {
        this.ncLineItem = this.ncDomainData.nclinesCaCo[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItem);
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNclineC();
        this.updateViews();
    }

    checkModifyNclineC(): void {
        if (this.ncLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params: NcLetterRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncCaCoService.checkModifyNclineC(params).subscribe(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        }
    }

    updateViews(): void {
        this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
        this.populateCodes();
        this.getAllAttachments();
        this.resetMemoTextFlags();
        let promise1 = this.loadMemosForLine();
        promise1.then(() => {
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.NCDrawerView, this.popupView);
            this.updateUiElementDataSource();
        });
    }

    updateMemosTextForLetter(): void {
        if (this.ncLineItem.isCauseTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.causeMtsn, this.ncLineItem.causeDescription);
        }

        if (this.ncLineItem.isCaTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.correctMtsn, this.ncLineItem.correctiveActionDescription);
        }
    }

    getCauseCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncCauseCodes.length; i++) {
            if (this.ncData.ncCauseCodes[i].causeCode == this.ncLineItem.caCode) {
                this.ncLineItem.causeDescription = (this.ncLineItem.causeDescription || '') + '\n' + (this.ncData.ncCauseCodes[i].causeLongDesc || '');
            }
        }
        this.ncLineItem.isCauseTextRevised = 'T';
    }

    getCorrCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncCaCodes.length; i++) {
            if (this.ncData.ncCaCodes[i].correctCode == this.ncLineItem.corrCode) {
                this.ncLineItem.correctiveActionDescription = (this.ncLineItem.correctiveActionDescription || '') + '\n' + (this.ncData.ncCaCodes[i].correctLongDesc || '');
            }
        }
        this.ncLineItem.isCaTextRevised = 'T';
    }

    loadMemosForLine(): Promise<void> {
        // if (lineIndex > -1 && this.ncData.nclines.length > lineIndex) {
        let promise1 = this.loadCauseTextForLetter();
        let promise2 = this.loadCorrActionMemoTextForLetter();
        return Promise.all([promise1, promise2]).then(() => {});
    }

    loadCauseTextForLetter(): Promise<void> {
        let causeMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0) {
            let caMemoText = this.domain.getMemoText(causeMemoReqDto.mtsn);

            if (caMemoText != null) {
                this.ncLineItem.causeDescription = caMemoText;
				return Promise.resolve();
            } else {
                return firstValueFrom(this.ncCaCoService.getMemoText(causeMemoReqDto))
                    .then(data => {
                        if (causeMemoReqDto.mtsn == this.ncLineItem.causeMtsn) {
                            this.ncLineItem.causeDescription = data.text;
                            this.domain.setMemoText(causeMemoReqDto.mtsn, data.text);
                        }
                    });
            }
        } else {
            this.ncLineItem.causeDescription = '';
            return Promise.resolve();
        }
    }

    loadCorrActionMemoTextForLetter(): Promise<void> {
        let correctMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0) {
            let coMemoText = this.domain.getMemoText(correctMemoReqDto.mtsn);

            if (coMemoText != null) {
                this.ncLineItem.correctiveActionDescription = coMemoText;
				return Promise.resolve();
            } else {
                return firstValueFrom(this.ncCaCoService.getMemoText(correctMemoReqDto))
                    .then(data => {
                        if (correctMemoReqDto.mtsn == this.ncLineItem.correctMtsn) {
                            this.ncLineItem.correctiveActionDescription = data.text;
                            this.domain.setMemoText(correctMemoReqDto.mtsn, data.text);
                        }
                    });
            }
        } else {
            this.ncLineItem.correctiveActionDescription = '';
			return Promise.resolve();
        }

    }

    saveCauseAttachments(attachmentGrp: number): void {
        this.ncLineItem.attachGrpCause = attachmentGrp;
        this.ncLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachGrpCa = attachmentGrp;
        this.ncLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCauseDescription(): void  {
        this.ncLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription(): void  {
        this.ncLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void  {
        if (this.ncDomainData.nclinesCaCo) {
            for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
                this.ncDomainData.nclinesCaCo[i].isCauseTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly(canEditThisStatus: boolean): void  {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        this.isScreenViewOnly = true;
    }

    setIsStatusViewOnly(disabled: boolean, canEditThisStatus: boolean = false): void {
        this.domain.setProcessEnabled(!disabled);
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly;
    }

    /**
     * Processes the current record to the next status
     * Implements optimized pattern with proper error handling and component destruction checks
     */
    process(): void {
        // If component is already destroyed, don't proceed
        if (this.isComponentDestroyed) {
            return;
        }
        
        this.processClick = true;
        
        // Capture current component state for race condition prevention
        const isDestroyed = this.isComponentDestroyed;
        
        // Run inside Angular for UI updates
        this.cdService.runInsideAngular(() => {
            if (this.isComponentDestroyed) return;
            
            this.saveData()
                .then(() => {
                    // Check if component was destroyed during async operation
                    if (isDestroyed || this.isComponentDestroyed) {
                        return;
                    }
                    
                    // Load custom elements data for validation
                    return this.loadCustomElementsDataForValidation(this.ncDomainData.nclinesCaCo)
                        .then(() => {
                            // Check again for component destruction
                            if (isDestroyed || this.isComponentDestroyed) {
                                return;
                            }
                            
                            try {
                                // Process to next status if all validations pass
                                if (this.isPopupComplete(this.ncType.frcCmpltCaPop, this.ncDomainData.nclinesCaCo, null, this.ncType.typeCaPopup) && 
                                    this.validateNcLinesCaCo()) {
                                    this.processToNextNcStatus();
                                }
                                
                                this.detectChanges();
                            } catch (error) {
                                console.error('Error during NC validation or processing:', error);
                                if (!this.isComponentDestroyed) {
                                    this.warningMessage = 'Error processing record. Please try again.';
                                    this.tipSharedService.messageDialogBoxService.show(
                                        this.warningMessage, 
                                        this.enums.MESSAGE_DIALOG_BOX.OK
                                    );
                                    this.detectChanges();
                                }
                            }
                        });
                })
                .catch(error => {
                    console.error('Error saving data during process:', error);
                    
                    // Check if component was destroyed during async operation
                    if (isDestroyed || this.isComponentDestroyed) {
                        return;
                    }
                    
                    // Show error message to user
                    this.cdService.runInsideAngular(() => {
                        if (!this.isComponentDestroyed) {
                            this.warningMessage = 'Error saving data during process. Please try again.';
                            this.tipSharedService.messageDialogBoxService.show(
                                this.warningMessage, 
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                            this.detectChanges();
                        }
                    });
                });
        });
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            super.doFocus(this.focusId);
        }
    }

    isRequired(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && isNullOrEmpty(value)) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element.toString();
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate(): void {
        if (this.currentLetterScope.currentNumber != this.origIdx) {
            this.updateViews();
        }
    }

    validateNcLinesCaCo(): boolean {
        this.warningMessage = '';
        this.origIdx = this.currentLetterScope.currentNumber;

        for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
            if (this.currentLetterScope.currentNumber != i) {
                this.currentLetterScope.currentNumber = i;
                this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope.currentNumber));
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            }
            if (this.isRequired("caCode", this.ncLineItem.caCode, this.vari[0].CAUSE_CODE_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.ncLineItem.caCode && this.ncType.srCauseCodeUsedFromTab == 'C' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncDomainData.ncCauseCodes, "caCode")) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.isRequired("corrCode", this.ncLineItem.corrCode, this.vari[0].CORRECTIVE_ACTION_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.isRequired("subtierSupplier", this.ncLineItem.subtierSupplier, this.vari[0].ENTER_SUBTIER_SUPPLIER_REQUIRED)) {
                this.checkModifyNclineC();
                return false;
            }
            if(!this.validateNCLineCauseCode(this.ncLineItem.caCode, this.ncLineItemCauseCodesList)) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_CAUSE_CODE_FOR_LINE + " " + this.ncLineItem.ncLetter;
                this.focusId = "caCode";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNclineC();
                this.checkViewUpdate();
                return false;
            }
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.validData = true;
            this.focusId = "";
            this.generalView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.popupView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            if (!this.validData) {
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.ncLine);
                this.checkViewUpdate();
                this.checkModifyNclineC();
                return false;
            }
            /* Custom Element validation ends */
        }
        if (this.currentLetterScope.currentNumber != this.origIdx) {
            this.currentLetterScope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.currentLetterScope.currentNumber));
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        }
        return true;
    }

    processToNextNcStatus(): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncCaCoService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNullOrEmptyString(data.approvalGroup)) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncCaCoService.getApprovalData(params)
                            .subscribe(result => {
                                if (result.message) {
                                    if (this.vari[0][result.message]) {
                                        this.warningMessage = this.vari[0][result.message];
                                    } else {
                                        this.warningMessage = result.message;
                                    }
                                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.loginIdGridData = result.loginIdList;
                                    if (!listNullOrEmpty(this.loginIdGridData)) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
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
            this.ncCaCoService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        if (this.vari[0][appData.message]) {
                            this.warningMessage = this.vari[0][appData.message];
                        } else {
                            this.warningMessage = appData.message;
                        }
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.loginIdGridData = appData.loginIdList;
                        if (this.loginIdGridData && this.loginIdGridData.length > 0) {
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

    processToNextStatus(userAcceptedAllWarnings?: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    userAcceptedAllWarnings,
            "alreadyCheckedPopupData":    this.ncType.typeCaPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
        };
        this.ncCaCoService.processToNextNcStatus(params)
            .subscribe(data => {
                if ( data.message && data.message == "THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES" ) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if(data.message && data.message.includes(this.getVariMessage("NC_LETTER"))) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message && data.messageType == "WARNING") {
                    this.splittedWarningMsgs = data.message.split("%split%");
                    this.showNextSplittedWarningMessage();
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.tipSharedService.messageDialogBoxService.show(this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.doFocus();
                        });
                    }
                    if (data.isCreateApprovalGroup) {
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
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
                        let reqParams: NonconformanceGetRequestDTO = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.nonconformanceService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    //
                                } else {
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    // this.eraseRedBorders();
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            });
                    }
                }
            });
    }

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WPD') {
            let isAutoDisplayPopup75 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 75) : false;
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 84) : false;
            super.navigateToPage('ncdiscrepancy', { "autoDisplayPopup75": isAutoDisplayPopup75,
        "autoDisplayPopup84":  isAutoDisplayPopup84});
        } else if (this.ncRecord.ncStatus == 'WD') {
            if (this.domain.pwAdmin.allowViewWdPriorToWcl == 'F') {
                super.navigateToPage('ncidentification');
            } else {
                let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncType.typeDisPopup == 84) : false;
                super.navigateToPage( 'ncdisposition' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
            }
        } else if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutCaCo(): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let params: LoadLayoutRequestDTO = {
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
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView, this.NCDrawerView, this.popupView]);
                        if (uiLayoutObj.adminDrawerView) {
                            this.NCDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements);
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.generalView) {
                            this.generalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.NCDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                super.setHeaderInfo(this.ncRecord);
                if (this.isFromNcUIConfig) {
                    this.setScreenViewOnly(true);
                    this.currentLetterScope.letterHighest = '';
                } else {
                    let userCanEdit = (this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus
                                        && !this.ncData.recordAlreadyLocked && this.screenPerm && this.domain.relatedNcTypeAllowsEdit);
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if (userCanEdit) {
                        this.canEditThisStatus = (this.ncRecord.ncStatus == "WCA");
                        if (!this.canEditThisStatus) {
                            switch (this.ncRecord.ncStatus) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRev == 'T') ? true : false;
                            }
                        }
                    }
                    let canEditThisStatus = this.ncRecord.ncStatus == "WCA" || this.canEditWithoutReverse;
                    if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)) || (this.domain.isNCOnHold())) {
                        this.setScreenViewOnly(canEditThisStatus);
                    }
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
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
                this.enableDisableFields();
                if (this.isFromNcUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                } else {
                    if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                        this.openPopup84(this.isScreenViewOnly, this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter);
                    }
                    this.loadCustomElementsData(this.ncLineItem.ncLetter);
                }
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            });
        });
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse)); 
        }
        if(this.lookUpUIElementById.get(element).attachmentSettings){
            this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly =  this.lookUpUIElementById.get(element).isReadOnly;
        }
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessNcType;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("caCode", "F", "O", this.ncType.fillCcWca, this.ncType.editCauseOnCauseTab);
            this.setElementState("causeDescription", "F", "O", "F", this.ncType.editCauseDescOnCauseTab);
            this.setElementState("corrCode", "F", "O", this.ncType.fillCaWca, this.ncType.editCaOnCauseTab);
            this.setElementState("correctiveActionDescription", "F", "O", "F", this.ncType.editCaDescOnCauseTab);
            
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }
        if (this.ncRecord) {
            if (this.ncPwAdmin.allowProcWca == 'T' && this.ncRecord.ncStatus == 'WCA') {
                this.domain.setProcessEnabled(true);
            } else if (this.ncPwAdmin.allowProcWca != 'T' && this.ncRecord.ncStatus == 'WCA') {
                this.domain.setProcessEnabled(false);
            }
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(): void {
        this.updateCustomElementValidations();
        this.ncType.subtierSupplierValidate = this.lookUpUIElementById.get("subtierSupplier").validationType;
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateNcType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView, true);
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView, true);
        let uiLayout = { "adminDrawerView": NCDrawerView, "generalView": generalView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.ncType.typeCode,
            "typeRev":      this.ncType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
        //     }
        // });
    }

    openTaskPlanning(): void {
        let params: any = {
            "currentLetter": this.ncLineItem.ncLetter,
            "fromState":     this.stateName
        };
        super.navigateToPage('nctaskplan', params);
    }

    /**
     * Retrieves default supplier contacts with optimized subscription management
     */
    getDefaultContacts(): void {
        // Skip if component is destroyed or no record/supplier available
        if (this.isComponentDestroyed || !this.ncRecord || !this.ncRecord.ncSupplier) {
            return;
        }
        
        // Run this operation outside Angular's zone for better performance
        this.cdService.runOutsideAngular(() => {
            // Create request parameters
            const params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty(this.ncRecord.siteCode) ? 
                    this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            
            // Use managed subscription with proper error handling
            this.createManagedSubscription(
                this.ncCaCoService.getSupplierDefaultContacts(params),
                {
                    next: (data) => {
                        // Skip if component destroyed
                        if (this.isComponentDestroyed) return;
                        
                        // Return to Angular's zone for UI updates
                        this.cdService.runInsideAngular(() => {
                            if (data.message) {
                                this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                                this.tipSharedService.messageDialogBoxService.show(
                                    this.warningMessage, 
                                    this.enums.MESSAGE_DIALOG_BOX.OK
                                );
                            } else {
                                this.domain.defaultContacts = [];
                                if (data.contactList && data.contactList.length > 0) {
                                    this.domain.defaultContacts[0] = data.contactList[0];
                                    if (data.contactList[1]) {
                                        this.domain.defaultContacts[1] = data.contactList[1];
                                    }
                                }
                            }
                            this.detectChanges();
                        });
                    },
                    error: (error) => {
                        console.error('Error retrieving supplier default contacts:', error);
                        
                        // Return to Angular's zone to show error message
                        this.cdService.runInsideAngular(() => {
                            this.tipSharedService.messageDialogBoxService.show(
                                this.vari[0].GENERIC_ERROR_MESSAGE || 'An error occurred while retrieving supplier contacts',
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                            this.detectChanges();
                        });
                    }
                },
                'getSupplierDefaultContacts'
            );
        });
    }
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdGridContainer);
        gridConfig.columns = this.ncCaCoService.getLoginIdGridColumns(this.vari[0]);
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
                this.ncLineItem = this.ncDomainData.nclinesCaCo[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                }, 100);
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

    /**Used when WD status is disabled and while processing from WCA to WA */
    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        if (newWhoResp) {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp,
            };
            this.createApproval(params).then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncRecord = data.ncRecord;
                    this.ncData.ncRecord = data.ncRecord;
                    this.updateWithNcRecord(this.ncRecord);
                    super.navigateToPage('ncapprovals', {}, true);
                }
            });
        }
    }

    createApproval(params: NcProcessToNextStatusRequestDTO): Promise<NcProcessToNextStatusResponseDTO> {
        return firstValueFrom(this.ncCaCoService.processToNextNcStatus(params)).then(result => result);
    }

    openZoomMemoFormCaCo: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    displayErrorMessage(message: string): void {
        this.warningMessage = message;
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cancleDisable(): boolean {
        let isDisable = !this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V' || this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'V' ;
        return isDisable;
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncDomainData) && !isNullOrEmpty(this.ncDomainData.nclinesCaCo)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.ncDomainData.nclinesCaCo.length - 1 > this.currentLetterScope.currentNumber
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncDomainData) && !isNullOrEmpty(this.ncDomainData.nclinesCaCo)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.currentLetterScope.currentNumber > 0
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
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

    openPopup(popupVal: number): void {
        if (popupVal === 84) {
            this.openPopup84(this.isScreenViewOnly, this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let additionalParams: PopupAdditionalParamsType = {};
            let lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal);
            if (lineNumber == -1) {
                lineNumber = null;
            }

            if(popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.populateDropdownDataForNcConclusionPop(additionalParams);
                additionalParams.modalWidth = "1150px";
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams.modalWidth = "1330px";
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth = "1500px";
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                this.populateDropDownDataForNcPredisp13(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
                lineNumber = 1;
            }
            this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, (this.ncType.frcCmpltCaPop === 'T') ? true : false, this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
        };
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly 
            && this.screenPerm
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'WCA';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWca === 'T' 
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

	getAllAttachments() {
        this.domain.allAttachmentBarComponents = [];
        this.elementComponentList.forEach(component => {
            if (component.getElement().elementType.startsWith("attachmentbar")) {
                if (component.getElement().id == "causeDescription") {
                    component.getAttachmentBarComponent().settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Cause Description", this.ncRecord.ncsn);
                } else if (component.getElement().id == "correctiveActionDescription") {
                    component.getAttachmentBarComponent().settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Corrective Action Description", this.ncRecord.ncsn);
                }
                this.domain.allAttachmentBarComponents.push(component.getAttachmentBarComponent());
            }
        });
        this.domain.allAttachmentBarComponents.forEach(att => att.settings.prevAttachGrp = att.settings.attachmentGrp);
        this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
        this.ncDescAttachmentSettings.attachmentGrp = this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter);
	}

    updateDmWhereUsedList(): void {
        this.getAllAttachments();
        TipAttachmentBarComponent.updateDmWhereUsedList(this.domain.allAttachmentBarComponents);
    }

    popupDataOkclicked(): void {
        if (this.ncType && this.ncType.frcCmpltCaPop == 'T') {
            let updatedNcLine = this.ncDomainData.nclinesCaCo.find(ncLine => ncLine.ncLetter == this.domain.popupOkClickedData.letter);
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        }
    }

    isPopupDetailsDisabled(): boolean {
        return !this.ncType?.typeCaPopup 
                || this.isFromNcUIConfig 
                || !this.domain.relatedNcTypeAllowsEdit 
                || !this.ncLineItem 
                || !this.ncLineItem?.ncLetter;
    }

    isPopupRequired(): boolean {
        return this.ncType?.frcCmpltCaPop == 'T' && this.ncRecord?.ncStatus == 'WCA';
    }
}
