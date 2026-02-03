import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChIdentificationService } from "./chIdentification.service";
import { ChProductComplaintService } from "../chProductComplaint/chProductComplaint.service";
import $log from 'hlog';
import lodash from 'lodash';
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { ChSerialMaster } from "src/sm_client/app/common/dataservice/domain/chSerialMaster.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ComplaintHandlingDTO } from "src/sm_client/app/common/dataservice/dto/complaintHandlingDTO.model";
import { ChProductComplaintListDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintListDTO.model";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChIdentification } from "src/sm_client/app/common/dataservice/domain/chIdentification.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ChCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCreateAndUpdateRequestDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SourceCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { CustomerFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { FindFormCustomerResponseDTO } from "src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model";
import { CustomerRequestDTO } from "src/sm_client/app/common/dataservice/dto/customerRequestDTO.model";
import { GCustomer } from "src/sm_client/app/common/dataservice/domain/gCustomer.model";
import { GCustomerSites } from "src/sm_client/app/common/dataservice/domain/gCustomerSites.model";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { prepareSingularMessage } from "src/sm_client/app/utils/tipUtils";
import { stringifyWithCircularReference } from "src/sm_client/app/utils/stringUtils";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";

import { TipTwoPaneFormComponent } from 'src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.component';

import { ValidateCustomerPartRelationRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateCustomerPartRelationRequestDTO.model";
import { ValidateCustomerPartRelationResponseDTO } from "src/sm_client/app/common/dataservice/dto/validateCustomerPartRelationResponseDTO.model";
import { CanComponentDeactivate } from 'src/sm_client/app/guards/unsaved-changes.guard';


interface TraceSerialGridRecod extends ChSerialMaster {
    serialNumber?: string
}

@Component({
    selector: 'ch-identification',
    templateUrl: './chIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipQaUiComponent,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        TipTwoPaneFormComponent,
        CustomerFindFormComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent
    ]
})
export class ChIdentificationComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit, CanComponentDeactivate {

    chsn: number;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    goToApprovals: boolean;
    chPwAdmin: ChPwadmin;
    stateName: string;
    traceBySerialGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    traceBySerialGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    traceBySerialGridData: TraceSerialGridRecod[];
    traceBySerialGridConfig: TipGridConfig<TraceSerialGridRecod>;
    traceBySerialGridSelectedData: string[];
    traceBySerialGridSelectedDataByTransSn: string[];
    traceBySerialGridHelper: GridHelper;
    continueWithoutSaving: boolean;
    pendingNavigationTarget: string = ''; // Navigation guard property
    isSerialRemoved: boolean;
    originalChQtyCh: number;
    isTraceBySerialDisabled: boolean;
    isTraceByLotDateHeatDisabled: boolean;
    isTraceByNoneDisabled: boolean;
    savedDataWarningMsgs: string[];
    userAcceptedAllWarnings: boolean;
    repaintGrid : boolean;
    dataLoading : boolean;
    canEditWithoutReverse : boolean;
    canEditThisStatus : boolean;
    serialsAlreadyAssigned : boolean;
    hasDependency: boolean;
    workOrder: string;
    paDateCheckedStatus: string;
    isPaCommentsUpdating: boolean;
    paUpdatedComments: string[];
    isTraceByNone: boolean;
    isTraceBySerial : boolean | string;
    isTraceByLotDateHeat: boolean | string;
    serialMasterList: ChSerialMaster[];
    chTypeObject: ChType;
    sortableOptionsCriticalView : TipUiSortableOptions;
    sortableOptionsQuantityView : TipUiSortableOptions;
    sortableOptionsCustomerIdentificationView : TipUiSortableOptions;
    sortableOptionsReportedByView : TipUiSortableOptions;
    criticalView: TipQaUiElement[] = [];
    quantityView: TipQaUiElement[] = [];
    customerIdentificationView: TipQaUiElement[] = [];
    reportedByView: TipQaUiElement[] = [];
    chRecordOrig: ChIdentification;
    validData: boolean;
    isChUpdating: boolean;
    isStatusViewOnly: boolean;
    disOkRemoveSerialBtn: boolean;
    chPn: string;
    chSerialProductList: ChSerialProductDTO[];
    disSerial: boolean;
    serialPattern: string;
    startSerialNum: string;
    endSerialNum: string;
    invalidSerialRange: boolean;
    invalidSerialRangeMessage: string;
    numberOfSn: number;
    warningMessForSerial: string;
    workOrderSerials: TraceSerialGridRecod[];
    selectedRowIndex: number;

    @ViewChild('traceBySerialGrid') traceBySerialDataGrid: GridComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;

    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormComponentInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipZoomMemoFormComponent) set zoomMemoFormInit(element: TipZoomMemoFormComponent) {
        this.zoomMemoFormComponent.componentSetter(element);
    }

    customerFindFormComponent = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindFormComponent.componentSetter(element);
    }

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownFormInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDownComponent.componentSetter(element);
    }

constructor(
  public chIdentificationService: ChIdentificationService,
  public domain: ComplaintHandlingDomain,
  public tipSharedService: TipSharedService,
  public notificationService: NotificationService,
  public chTypeDomain: ChTypeDomain,
  public complainthandlingservice: ComplaintHandlingService,
  public chProductComplaintService: ChProductComplaintService,
  router: Router
) {
  super(
    "chIdentification",
    domain,
    tipSharedService,
    notificationService,
    complainthandlingservice,
    chTypeDomain,
    router
  );
}


    ngOnInit(): void {
        super.onInit();
        this.domain.updateChType = this.updateChType.bind(this);
        // Initialize original quantity tracking
        this.originalChQtyCh = 0;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.stateName =  this.tipSharedService.stateInfoService.getCurrentState();
        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("chsn")) {
            let chsn = url.searchParams.get("chsn");
            if (chsn) {
                this.chsn =  Number.parseInt(chsn);
            }
        } else {
            this.chsn = this.stateParams.chsn;
            this.goToApprovals = this.stateParams.goToApprovals;
        }
        this.chPwAdmin = this.domain.getPwadmin();
        this.traceBySerialGridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CH_IDENT_TRACE_BY_SERIAL_GRID_CONTAINER;
        this.traceBySerialGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_IDENT_TRACE_BY_SERIAL_GRID_GENRIC_NAME;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
        this.continueWithoutSaving = false;
        this.isSerialRemoved = false;
        this.domain.isFromChUIConfig = false;
        if (this.currentStateName.includes('chtypeuiconfig')) {
            this.domain.isFromChUIConfig = true;
            this.domain.clearRecordSpecificDomainData();
            this.domain.setChTypeObject(this.chTypeDomain.currentSelectedRecord);
            this.subscribeToEventQueueService(this.chTypeDomain, "CANCEL_CH_TYPE_CHANGES", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_TYPE_RECORD_CHANGED_CHILD", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_SHOW_HISTORY_CHANGED", () => {
                this.navigateWithReload(this.router.url);
            });
            this.setLanguageFromUiConfiguration();
        }
        this.isTraceBySerialDisabled = false;
        this.isTraceByLotDateHeatDisabled = false;
        this.isTraceByNoneDisabled = false;
        this.domain.defaultContacts = [];
        // this.currentWorkflow = {};
        // this.currentPhysAccountability = {};
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.setIsStatusViewOnly(false);
        this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do
        this.repaintGrid = false;
        this.dataLoading = false;
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.serialsAlreadyAssigned = false;
        this.hasDependency = true;
        this.workOrder = null;
        // this.workOrderSerials = [];
        this.workOrderSerials = [];
        this.domain.sName = this.lastDotName(this.currentStateName);

        //TODO: Chinmoy: Need to move that to cleanup function
        // $scope.$on('tip:logout', () => {
        //     $log.info("chIdent tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });

        let self = this;
        this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.chTypeDomain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.domain, 'CH_RECORD_SAVE', () => {
            this.saveDataAfterValidation();
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

        this.activate();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            self.vari = self.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "CUSTOM_DATE_TIME_MODIFIED", () => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ADDED_TO_UI_CONFIG", () => {
            this.updateChType();
        });

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ELEMENT_MODIFIED", () => {
            this.dataModified();
        });

        // $('#workflowModal').on('shown.bs.modal', function () {
        //     $('#' + self.focusId).focus();
        // });

        this.subscribeToEventQueueService(this.chTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.router.url);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.traceBySerialGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.traceBySerialGridContainer, this.traceBySerialGridGenericName,
            this.traceBySerialDataGrid.getGridInstance());
        if (this.domain.isFromChUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("CHIdentificationParentId", false);
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate(): void {
        super.activate();
        // this.isWorkflowEnabled = false;
        //physical Accountability checks
        this.paDateCheckedStatus = null;
        this.isPaCommentsUpdating = false;
        this.paUpdatedComments = null;

        if (this.domain.isChCreating) {
            console.log("chTypeObj: ", this.domain.getChTypeObject());
            this.isTraceByNone = true;
            this.isTraceBySerial = false;
            super.emptyHeaderInfo();
        }
        // this.lookUp = {};
        this.chRecord = {};
        // this.serialMaster = [];
        this.serialMasterList = [];

        if (this.chsn) {
            // setTimeout(function () {
            //     $("#sfeComplaintHandling").addClass("active");
            // }, 20);
            let request: ChRecordGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "chsn":           this.chsn,
                "isChViewOnly":   true,
                "securityGroups": this.userData.securityGroups,
            };
            this.chIdentificationService.getChRecord(request)
                .subscribe(data => {
                    let response: ComplaintHandlingDTO = data;
                    if (!response.message || response.messageType === 'INFO') {
                        this.domain.setChData(response);
                        this.chData = this.domain.getChData();
                        this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
                        this.chRecord = this.chData.chRecord;
                        this.setHeaderInfo( this.chRecord);
                        if (this.goToApprovals) {
                            this.navigate(['/app/complainthandling/chapprovals']);
                        } else {
                            this.setAccess();
                            this.initUISortingOptions();
                            this.loadChIdentificationData();
                        }

                        this.getSerialCreate(false);
                    }
                });
        } else {
            this.chData = this.domain.getChData();
            this.chsn = lodash.get(this, "chData.chRecord.chsn", 0);
            this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
            this.initUISortingOptions();
            this.loadChIdentificationData();
            this.serialsAlreadyAssigned = false;
            if (this.domain.isChCreating && this.domain.isShopFloorCh && this.domain.sfeWorkOrder) {
                // Creating new CH from ShopFloor
                this.chRecord.chnumber = '';
                this.chRecord.workOrder = this.domain.sfeWorkOrder.workOrder;
                this.chRecord.chPn = this.domain.sfeWorkOrder.partNumber;
                this.chRecord.chPnRev = this.domain.sfeWorkOrder.partRevision;
                this.chRecord.chPnDesc = this.domain.sfeWorkOrder.partDesc;
                this.chRecord.modLinkFrom = 'SFE';
                this.chRecord.modLinkTransactSn = 0;
                this.chRecord.chLotQty = this.domain.sfeWorkOrder.orderQty;
                this.chRecord.chQtyInsp = this.domain.sfeWorkOrder.orderQty;
                if (this.chRecord.chLotQty == 1) {
                    this.chRecord.chQtyCh = this.chRecord.chLotQty;
                } else {
                    this.chRecord.chQtyCh = null;
                }

                this.chRecord.workCenter = this.domain.sfeOperation.woOperationStepRecord.workCenter;
                this.chRecord.operationCode = this.domain.sfeOperation.woOperationStepRecord.operationCode;
                this.chRecord.stepOrder = this.domain.sfeOperation.woOperationStepRecord.stepOrder;
                this.chRecord.stepOrderSub = this.domain.sfeOperation.woOperationStepRecord.stepOrderSub;
                if (this.isSfeLinkedSerializedCh()) {
                    this.handleLinkedSerializedAssignment();
                }
            }

            if(this.chsn) {
                this.getSerialCreate(false);
            }
        }
        // Set initial quantity for new records
        if (this.domain.isChCreating) {
            this.chRecord.chQtyCh = this.chRecord.chLotQty || 0;
        }
    }

    /**
     * CanDeactivate guard implementation.
     * Called by Angular Router before navigation to check for unsaved changes.
     * @returns Promise<boolean> - true to allow navigation, false to block
     */
    canDeactivate(): Promise<boolean> | boolean {
        // If we've already confirmed to proceed without saving, allow navigation
        if (this.continueWithoutSaving) {
            this.continueWithoutSaving = false; // Reset for next time
            return true;
        }

        // Check if there are unsaved changes
        if (this.hasUnsavedChanges()) {
            return this.promptForUnsavedChanges();
        }

        // No unsaved changes, allow navigation
        return true;
    }

    /**
     * Checks if there are unsaved changes in the form.
     * @returns boolean - true if there are unsaved changes
     */
    override hasUnsavedChanges(): boolean {
        return this.domain.isChUpdating || this.domain.isChCreating;
    }

    /**
     * Shows confirmation modal to ask user about discarding unsaved changes.
     * @returns Promise<boolean> - true if user confirms discard, false otherwise
     */
    private promptForUnsavedChanges(): Promise<boolean> {
        let message = this.getVariMessage("WARN_ON_NAVIGATION");
        if (!message) {
            message = "You have not saved your data yet. Do you still want to continue without saving?";
        }

        return this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO).then(result => {
            if (result === MESSAGE_DIALOG_BOX.YES) {
                // User chose to discard changes
                return this.discardChangesAndProceed();
            } else {
                // User chose to stay and keep editing
                return false; // Block navigation
            }
        });
    }

    /**
     * Discards all unsaved changes and prepares for navigation.
     * Resets editing flags, unlocks record, and reloads from server.
     * @returns Promise<boolean> - always returns true after cleanup
     */
    private discardChangesAndProceed(): Promise<boolean> {
        $log.info("ChIdentification: Discarding unsaved changes");

        // Reset editing flags (makes Save button disabled)
        this.resetEditFlags();

        // Unlock record if it was locked
        if (this.chRecord?.chsn && this.domain.lockedChsn === this.chRecord.chsn) {
            this.unlockCh(this.chRecord.chsn);
        }

        // Reload the record from server to get fresh data
        if (this.chRecord?.chsn) {
            return this.reloadRecordFromServer(this.chRecord.chsn).then(() => {
                // Set flag to allow navigation on next attempt
                this.continueWithoutSaving = true;
                return true;
            }).catch((error) => {
                $log.error("Error reloading record after discard:", error);
                // Even if reload fails, allow navigation since user chose to discard
                this.continueWithoutSaving = true;
                return true;
            });
        } else {
            // New record being created, just clear the domain
            this.domain.clearRecordSpecificDomainData();
            this.continueWithoutSaving = true;
            return Promise.resolve(true);
        }
    }

    /**
     * Reloads the CH record from the server.
     * @param chsn - The CH serial number
     * @returns Promise<void>
     */
    private reloadRecordFromServer(chsn: number): Promise<void> {
        return new Promise((resolve, reject) => {
            let params: ChRecordGetRequestDTO = {
                chsn: chsn,
                businessUnit: this.userData.businessUnit
            };

            this.complainthandlingservice.getChRecord(params).subscribe({
                next: (data) => {
                    // Update all data references
                    this.chData = data;
                    this.chRecord = data.chRecord;
                    this.domain.setChData(data);

                    // Update the view
                    this.updateViews();

                    $log.info("ChIdentification: Record reloaded after discarding changes");
                    resolve();
                },
                error: (error) => {
                    $log.error("ChIdentification: Error reloading record:", error);
                    reject(error);
                }
            });
        });
    }

    isSfeLinkedSerializedCh(): boolean {
        return this.domain.isShopFloorCh && this.domain.sfeWorkOrder && this.domain.sfeWorkOrder.traceBySerialNumber == 'T';
    }

    handleLinkedSerializedAssignment(): void {
        //Comment during migration: OpenAllocateDeallocateWorkOrderModal was not implemented, kept this segment of code if it gets used for any future functionality as it was
        //already there from the begining
        // if (this.chTypeObject.autoAllocateWoSn == "F") {
        //     this.openAllocateDeallocateWorkOrderModal(this.chRecord.workOrder, false);
        // }
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateChType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.CHDrawerView, this.receiving, this.updateChType.bind(this));
            }
        };
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties(this.criticalView, this.updateChType.bind(this));
        this.sortableOptionsQuantityView = this.getSortableOptionsProperties(this.criticalView, this.updateChType.bind(this));
        this.sortableOptionsCustomerIdentificationView = this.getSortableOptionsProperties(this.criticalView, this.updateChType.bind(this));
        this.sortableOptionsReportedByView = this.getSortableOptionsProperties(this.criticalView, this.updateChType.bind(this));

        if (!this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQuantityView = {
                "disabled": true,
            };
            this.sortableOptionsCustomerIdentificationView = {
                "disabled": true,
            };
            this.sortableOptionsReportedByView = {
                "disabled": true,
            };
        }
    }

    saveDataAfterValidation(): void {
        if (this.validateRequiredFields()){
            this.saveData();
        }
    }

    saveData(): void {
        if (this.domain.isChCreating && !this.serialsAlreadyAssigned) {
            if (this.isSfeLinkedSerializedCh()) {
                this.handleLinkedSerializedAssignment();
            } else {
                this.popUpTracebilityModal();
            }
        } else {
            this.saveChDataToDb();
        }
    }

    updateViews(): void {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes();
        this.chRecordOrig = lodash.cloneDeep(this.chRecord);
        this.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView);
        uiLayoutUtils.bindDataSourceToAllUiElements(this.getCombinedArrayOfAllSections(), this);
    }

    clickWarningYes(): void {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            if (this.focusId == 'chRcvrWoPn') {
                this.savedDataWarningMsgs.splice(index, 1);
            } else {
                this.savedDataWarningMsgs = [];
            }
        }
        hideModal("#warningMessYesNoChIdent");
        this.showNextWarningMessage();
    }

    clickWarningNo(): void {
        hideModal("#warningMessYesNoChIdent");
        this.doFocus();
    }

    showNextWarningMessage(): boolean {
        if (lodash.size(this.savedDataWarningMsgs) > 0) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            if (key == 'chRcvrWoPn') {
                this.warningMessage = this.getVariMessage("RCVR_WO_PN_WARN");
                this.focusId = 'chRcvrWoPn';
            } else {
                this.focusId = key;
                let notFoundFieldLabels: string[] = [];
                this.savedDataWarningMsgs.forEach(key => {
                    notFoundFieldLabels.push(this.vari[0][this.lookUpUIElementById.get(key).displayLabelID]);
                });
                this.warningMessage = prepareSingularMessage(notFoundFieldLabels, this.vari);
            }
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if(response == MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else {
                    this.clickWarningNo();
                }
            });
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveChDataToDb();
            return true;
        }
    }

    handleValidationErrors(message: string): void {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors: any = JSON.parse(message);
            let str: string = "";
            let errorMsg: string = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'chRcvrWoPn') {
                        errorMsg = this.getVariMessage("RCVR_WO_PN_ERROR");
                        this.focusId = 'workOrder';
                    } else {
                        this.lookUpUIElementById.get(key).drawRedBorder = true;
                        str = this.getVariMessage("ENTER_VALID_VARIABLE");
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById.get(key).displayLabelID]) + '\n';
                        if (this.focusId == "") {
                            this.focusId = key;
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (lodash.size(this.savedDataWarningMsgs) > 0) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    saveChDataToDb(cleanup?: boolean): void {
        // NEW: Validate customer-part relationship before save if parameter is enabled
        let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        if (chTypeObj.useCustomerToPartRel === 'T') {
            // Perform validation and block save if invalid
            this.validateCustomerPartRelationBeforeSave().then(isValid => {
                if (isValid === true) {
                    // Validation passed, proceed with save
                    this.proceedWithSave(cleanup);
                } else {
                    // Validation failed, save is blocked
                    $log.info("Save blocked due to invalid customer-part number relationship");
                }
            }).catch(error => {
                // Handle any errors in validation
                $log.error("Error during customer-part validation:", error);
                this.messageDialogBoxService.show(
                    "An error occurred during validation. Please try again.",
                    MESSAGE_DIALOG_BOX.OK
                );
            });
        } else {
            // Parameter OFF, proceed with save directly
            this.proceedWithSave(cleanup);
        }
    }

    private proceedWithSave(cleanup?: boolean): void {
        if (this.domain.isChCreating || this.domain.isChUpdating || cleanup) {
            if (this.chRecord.chPo) {
                this.chRecord.chPo = (this.chRecord.chPo).toUpperCase();
            }
            this.chRecord.businessUnit = this.chRecord.businessUnit ? this.chRecord.businessUnit : this.userData.businessUnit;
            this.chRecord.chType = this.chRecord.chType ? this.chRecord.chType : this.domain.getChTypeObject().chType;
            this.chRecord.chTypeRev = this.chRecord.chTypeRev ? this.chRecord.chTypeRev : this.domain.getChTypeObject().typeRev;

            let chRecordParams: ChCreateAndUpdateRequestDTO = {};
            chRecordParams.chRecord = lodash.cloneDeep(this.chRecord);
            if (chRecordParams.chRecord.chDateCreat) {
                chRecordParams.chRecord.chDateCreat = dateToFrmtDateDetailed(chRecordParams.chRecord.chDateCreat);
            } else {
                chRecordParams.chRecord.chDateCreat = $('#chDateCreat').val() ? dateToFrmtDateDetailed($('#chDateCreat').val()) : null;
            }
            if (chRecordParams.chRecord.chDateAware) {
                chRecordParams.chRecord.chDateAware = dateToFrmtDateDetailed(chRecordParams.chRecord.chDateAware);
            } else {
                chRecordParams.chRecord.chDateAware = $('#chDateAware').val() ? dateToFrmtDateDetailed($('#chDateAware').val()) : null;
            }
            this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  dateToFrmtDateDetailed( this.chRecord.processDateWcl) : null;

            chRecordParams.loginId = this.userData.loginId;
            chRecordParams.businessUnit = this.userData.businessUnit;
            chRecordParams.isChCreating = this.domain.isChCreating;
            chRecordParams.isChUpdating = this.domain.isChUpdating;
            // chRecordParams.paDateCheckedStatus = this.paDateCheckedStatus;
            // chRecordParams.isPaCommentsUpdating = this.isPaCommentsUpdating;
            // if (chRecordParams.isPaCommentsUpdating) {
            //     chRecordParams.paComments = this.paUpdatedComments;
            // }
            chRecordParams.chsn = this.chRecord.chsn ? this.chRecord.chsn : 0;
            if (this.domain.isChCreating || this.domain.serialsAddedToCh) {
                chRecordParams.isSerialized = false;
                if (this.isTraceBySerial == true || this.isTraceBySerial == 'T') {
                    chRecordParams.isSerialized = true;
                }
                chRecordParams.isLotControlled = false;
                if (this.isTraceByLotDateHeat == true || this.isTraceByLotDateHeat == 'T') {
                    chRecordParams.isLotControlled = true;
                }
                chRecordParams.serialsAddedAfterCreation = this.domain.serialsAddedToCh;
            }
            chRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            chRecordParams.serialMaster = this.serialMasterList;

            if (cleanup) {
                if (!chRecordParams.isChCreating) {
                    super.saveAndCleanup(chRecordParams, cleanup);
                }
            } else {
                this.chIdentificationService.saveChIdentification(chRecordParams)
                    .subscribe(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            this.handleValidationErrors(message);
                        } else {
                            if (this.domain.isChCreating) {
                                this.domain.isGridUninitializedAfterRecordCreation = true;
                            }
                            this.getChRecordInfo(data).then(() => {
                                //Can not save cutom element data without CHSN
                                this.saveCustomElementsData();
                                super.chDataWasSaved();
                                if (this.domain.isShopFloorCh) {
                                    this.domain.dispatchEvent("UPDATE_STEP_CH_STATUS");
                                }
                            });
                        }
                    });
            }
        }
    }

    getChRecordInfo(data: ChCreateAndUpdateRequestDTO): Promise<void> {
        let reqParams: ChRecordGetRequestDTO = {
            "chnumber":       data && data.chRecord ? data.chRecord.chnumber : this.chRecord.chnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "chsn":           data && data.chRecord ? data.chRecord.chsn : this.chRecord.chsn,
            "securityGroups": this.userData.securityGroups
        };

        return firstValueFrom(this.chIdentificationService.getChRecord(reqParams))
            .then(chData => {
                $log.info("getChRecord: ", chData);
                if (chData.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(chData.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus();
                    });
                } else {
                    let self = this;
                    self.dataLoading = true;
                    this.domain.setChData(chData);
                    this.chRecord = chData.chRecord;
                    this.setHeaderInfo(this.chRecord);
                    this.formatDate();
                    this.setAccess();
                    this.enableDisableFields();
                    // this.disableChQtyFldIfSerialized();

                    if (this.domain.isChUpdating) {
                        this.updateViews();
                        this.resetEditFlags();
                        this.isChUpdating = false;
                        this.domain.setChType("");
                        this.domain.setChTypeObject({});
                        this.paDateCheckedStatus = null;
                        this.isPaCommentsUpdating = false;
                        this.paUpdatedComments = null;
                    } else {
                        this.domain.isChCreating = false;
                        this.domain.setChType("");
                        this.domain.setChTypeObject({});
                        this.domain.firstLetterAdded = true;
                        super.navigateToPage('chproductcomplaint');
                    }
                    if (this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    this.userAcceptedAllWarnings = false;
                    //Updating datasource may fire on change event
                    setTimeout(function () {
                        self.dataLoading = false;
                    }, 250);
                }
            });
    }

    cancelData(): void {
        this.chRecord = this.chData.chRecord = lodash.cloneDeep(this.chRecordOrig);
        this.resetEditFlags();
        this.updateViews();
        // this.navigate([this.convertStateToRoute('app.nonconformance.chlist')]);
        super.navigateToPage('chlist');
    }

    getDefaultContacts(): void {
        if (this.chRecord && this.chRecord.chSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     lodash.isEmpty(this.chRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };

            this.complainthandlingservice.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage("VIEW_PERSON_APPR_GRP"), MESSAGE_DIALOG_BOX.OK);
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

    getCombinedArrayOfAllSections(): TipQaUiElement[][] {
        return [ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection: TipQaUiElement[][] = this.getCombinedArrayOfAllSections();
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.chData.message) {
            this.messageDialogBoxService.show(this.getVariMessage(this.chData.message), MESSAGE_DIALOG_BOX.OK);
        }
    }

    setIsStatusViewOnly(disabled: boolean): void {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly || super.objectIsEmpty(this.chRecord);
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'chRcvrWoPn') {
                this.focusId = 'workOrder';
            }
            super.doFocus(this.focusId);
            this.focusId = "";
        }
    }

    isElementValid(element: TipQaUiElement): void {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.chRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.chRecord[element.bindValue] == undefined || this.chRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.chRecord[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", element.label ? element.label : this.vari[0][element.displayLabelID]);
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields(): boolean {
        this.validData = true;
        this.focusId = "";
        let self = this;

        self.criticalView.forEach( (element) => {
            self.isElementValid(element);
        });

        self.quantityView.forEach( (element) => {
            self.isElementValid(element);
        });

        self.reportedByView.forEach( (element) => {
            self.isElementValid(element);
        });

        self.customerIdentificationView.forEach( (element) => {
            self.isElementValid(element);
        });

        if (!this.validData) {
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    setTraceableByPart(partObject: GItemMaster): void {
        this.isTraceBySerial = partObject.traceBySerialNumber == 'T' ? true : false;
        let traceByLot = partObject.traceByLotCode == 'T' ? true : false;
        let traceByDate = partObject.traceByDateCode == 'T' ? true : false;
        let traceByHeat = partObject.traceByHeatCode == 'T' ? true : false;
        this.isTraceByLotDateHeat = traceByLot || traceByDate || traceByHeat;
        this.isTraceByNone = !(this.isTraceBySerial || this.isTraceByLotDateHeat);
    }

    popUpTracebilityModal(): void {
        // if (this.chRecord.workOrder) {
        //     let foundSerial = false;
        //     let params = {
        //         workOrder: this.chRecord.workOrder,
        //         businessUnit: this.userData.businessUnit
        //     };
        //     this.workOrderSerials = [];
        //     let self = this;
        //     this.chIdentificationService.getWoSerialNumbers(params).then(data => {
        //         $log.info("getWoSerialNumbers: ", data);
        //         if (data.message) {
        //             self.warningMessage = self.getVariMessage(data.message);
        //             angular.element('#warningMessChIdent').modal('show');
        //         } else {
        //             for (let entry of data.snTransCurrList) {
        //                 let serialNumObj = {
        //                     "serialNumber": entry.serialnum
        //                 };
        //                 self.workOrderSerials.push(serialNumObj);
        //                 foundSerial = true;
        //             }
        //             console.log(`SERIALS: ${JSON.stringify(self.workOrderSerials)}`);
        //             if (foundSerial) {
        //                 self.isTraceBySerial = true;
        //                 self.isTraceByLotDateHeat = false;
        //                 self.isTraceByNone = false;
        //                 //TODO - Rework
        //                 // if (self.chType.promptForTraceability == 'T') {
        //                     angular.element('#tracebility').modal('show');
        //                 // } else {
        //                 //     self.clickOkOnTraceModal();
        //                 // }
        //             } else if (self.chRecord.chPn) {
        //                 // check trace by on item master
        //                 let p1 = {
        //                     "partNumber": self.chRecord.chPn,
        //                     "businessUnit": self.userData.businessUnit
        //                 }
        //                 self.chIdentificationService.getItemMaster(p1).then(data1 => {
        //                     $log.info("getItemMaster: ", data1);
        //                     if (data1.message) {
        //                         self.warningMessage = self.getVariMessage(data1.message);
        //                         angular.element('#warningMessChIdent').modal('show');
        //                     } else {
        //                         let part = data1.itemMaster;
        //                         if (part) {
        //                             self.setTraceableByPart(self, part);
        //                         } else {
        //                             self.isTraceBySerial = false;
        //                             self.isTraceByLotDateHeat = false;
        //                             if (self.isTraceByLotDateHeatDisabled) {
        //                                 self.isTraceByLotDateHeat = true;
        //                                 self.isTraceByNone = false;
        //                             }
        //                             if (self.isTraceBySerialDisabled) {
        //                                 self.isTraceBySerial = true;
        //                                 self.isTraceByNone = false;
        //                             }
        //                         }
        //                         if (self.chType.promptForTraceability == 'T') {
        //                             angular.element('#tracebility').modal('show');
        //                         } else {
        //                             self.clickOkOnTraceModal();
        //                         }
        //                     }
        //                 });
        //             } else {
        //                 self.isTraceBySerial = false;
        //                 self.isTraceByLotDateHeat = false;
        //                 if (self.isTraceByLotDateHeatDisabled) {
        //                     self.isTraceByLotDateHeat = true;
        //                     self.isTraceByNone = false;
        //                 }
        //                 if (self.isTraceBySerialDisabled) {
        //                     self.isTraceBySerial = true;
        //                     self.isTraceByNone = false;
        //                 }
        //                 if (self.chType.promptForTraceability == 'T') {
        //                     angular.element('#tracebility').modal('show');
        //                 } else {
        //                     self.clickOkOnTraceModal();
        //                 }
        //             }

        //         }
        //     });
        // } else {
        this.isTraceBySerial = false;
        // this.isTraceByLotDateHeat = false;
        // if (this.isTraceByLotDateHeatDisabled) {
        //     this.isTraceByLotDateHeat = true;
        //     this.isTraceByNone = false;
        // }
        // if (this.isTraceBySerialDisabled) {
        //     this.isTraceBySerial = true;
        //     this.isTraceByNone = false;
        // }
        // if (this.chType.promptForTraceability == 'T') {
        showModal("#tracebility");
        // } else {
        //     this.clickOkOnTraceModal();
        // }
        // }
    }

    clickOkOnTraceModal(): void {
        // this.isTraceBySerial = isSerialized? isSerialized : false;
        if (this.isTraceBySerial) {
            this.createSerial();
        } else {
            this.saveChDataToDb();
        }
    }

    createSerial(): void {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        showModal("#traceBySerial");
        this.chPn = this.chRecord.chPn;
        this.loadTraceBySerialGrid();
    }

    getSerialCreate(shouldOpenSerialModal: boolean = true): void {
        let params: ChSerialProductDTO = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.chRecord.businessUnit,
        };

        this.chIdentificationService.getChSerialProduct(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.chSerialProductList = data.chSerialProductList;
                this.serialMasterList =  data.chSerialMasterList;
                this.traceBySerialGridData = [];

                for (let i = 0; i < this.serialMasterList.length; i++) {
                    let serial: TraceSerialGridRecod = {...this.serialMasterList[i], serialNumber: this.serialMasterList[i].sn};
                    this.traceBySerialGridData.push(serial);
                }

                if(shouldOpenSerialModal) {
                    this.createSerial();
                }
            }
        });
    }

    canViewSerial(): boolean {
        if (this.chRecord && this.chRecord.chStatus == "NEW" && this.chRecord.chsn > 0) {
            return true;
        }
    }

    traceBySerialOk(): void {
        // validation
        if (!this.disSerial || this.traceBySerialGridData.length > 0) {
            this.domain.isChUpdating = true;
            this.isChUpdating = true;
            this.isTraceBySerial = true;
            this.domain.serialsAddedToCh = true;
        }
        if (this.isSerialRemoved) {
            this.domain.isChUpdating = true;
            if (this.traceBySerialGridData.length == 0) {
                this.disOkRemoveSerialBtn = true;
            } else {
                this.disOkRemoveSerialBtn = false;
            }
        }
        $log.info('traceBySerialOk');
        if (this.validateTraceBySerial()) {
            hideModal("#traceBySerial");
            this.processNextFromSerialModel();
            this.isSerialRemoved = false;
        }
    }

    processNextFromSerialModel(): void {
        // Ensure original quantity is stored before processing
        this.storeOriginalQuantityIfNeeded();

        // ROBUST APPROACH: Always preserve original quantity if user manually entered one
        // and serial count is 0 (i.e., all serials were removed)
        if (this.originalChQtyCh > 0 && this.traceBySerialGridData.length === 0) {
            // User had originally entered a quantity and now all serials are removed
            // Preserve the original quantity regardless of serialization status
            this.chRecord.chQtyCh = this.originalChQtyCh;
        } else if (this.chRecord.chSerials === 'F' && this.originalChQtyCh > 0) {
            // For explicitly non-serialized items, always preserve original quantity
            this.chRecord.chQtyCh = this.originalChQtyCh;
        } else {
            // For truly serialized items or when no original quantity exists, use serial count
            this.chRecord.chQtyCh = this.traceBySerialGridData.length;
        }

        // if (this.isTraceByLotDateHeat) {
        //     angular.element('#traceBySerial').modal('hide');
        //     angular.element('#traceByLot').modal('show');
        //     this.loadTraceByLotGrid();
        // } else {
        this.populateChSerialMaster(this.traceBySerialGridData);
        this.saveChDataToDb();

        // Dispatch event to notify other components
        this.domain.dispatchEvent("CH_MODIFY_KEY_DATA_UPDATED");
        // }
    }

    traceBySerialClick(): void {
        this.isTraceByNone = false;
        if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.isTraceByNone = true;
        }
    }

    clearTraceBySerialFields(): void {
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
    }

    addSerialsFromFile (): void {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.traceBySerialGridData.map(item => item.serialNumber),
                    "serialPattern":         this.serialPattern,
                    "quantity":              this.chRecord.chLotQty,
                    "moduleType":            'CH',
                    "businessUnit":          this.userData.businessUnit
                };
                this.chIdentificationService.validateSerialNumbers(params).subscribe(data => {
                    if (data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                        if (data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                        } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                        }
                    } else {
                        let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNumber}));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                        for (let serial of data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNumber": serial
                            });
                            this.disOkRemoveSerialBtn = false;
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                        this.domain.shouldAutoAllocateSerial = true;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums(): void {
        let serialsList: TraceSerialGridRecod[] = this.traceBySerialGridData;
        this.numberOfSn = serialsList.length;
        let params: SerialNumberRangeRequestDTO = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       this.chRecord.chLotQty && this.chRecord.chLotQty > 0 ? this.chRecord.chLotQty - serialsList.length : 0
        };

        this.chIdentificationService.getSerialNumberRange(params).subscribe(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.message) {
                this.invalidSerialRange = true;
                switch (data.messageCode) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.message + " " + data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.message] + " " + data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                }
            } else {
                if (!this.chRecord.chLotQty || data.serialNumbers.length + this.numberOfSn <= this.chRecord.chLotQty) {
                    let originalSerialGridData: TraceableElementDTO[] = this.traceBySerialGridData.map(item => ({serialNumber: item.serialNumber}));
                    this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                    let serialNum = '';
                    for (let i = 0; i < data.serialNumbers.length; i++) {
                        serialNum = data.serialNumbers[i];
                        let serialNumObj = {
                            "serialNumber": serialNum
                        };
                        serialsList.push(serialNumObj);
                        this.disOkRemoveSerialBtn = false;
                    }

                    this.traceBySerialGridData = serialsList;
                    this.numberOfSn = this.traceBySerialGridData.length;
                    this.domain.shouldAutoAllocateSerial = true;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    removeSerialNum(): void {
        if (this.traceBySerialGridSelectedData) {
            if (this.chSerialProductList && this.chSerialProductList.length > 0 && this.traceBySerialGridSelectedDataByTransSn && this.traceBySerialGridSelectedDataByTransSn.length > 0) {
                for ( let k = 0; k < this.chSerialProductList.length; k++ ) {
                    if ( this.traceBySerialGridSelectedDataByTransSn.includes(this.chSerialProductList[k].sn)) {
                        this.messageDialogBoxService.show(this.getVariMessage("TRACEABILITY_ALLOCATED_TO_SERIAL_CH"), MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                }
            }

            let currentSerialList: TraceSerialGridRecod[] = lodash.cloneDeep(this.traceBySerialGridData);
            for (let i = 0; i < currentSerialList.length; i++) {
                if (this.traceBySerialGridSelectedData.includes(currentSerialList[i].serialNumber)) {
                    let index = this.traceBySerialGridData.findIndex(row => {
                        return row.serialNumber == currentSerialList[i].serialNumber;
                    });
                    if (index >= 0) {
                        this.traceBySerialGridData.splice(index, 1);
                    }
                }
            }
            this.numberOfSn = this.traceBySerialGridData.length;
            this.disOkRemoveSerialBtn = this.numberOfSn == 0;
            this.isSerialRemoved = true;
            this.traceBySerialDataGrid.getGridInstance().refresh();
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_THE_SERIAL_NUMBER"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    validateTraceBySerial(): boolean {
        if (this.traceBySerialGridData.length < this.chRecord.chQtyCh) {
            this.warningMessForSerial = this.getVariMessage("SERIAL_NUMS_LESS_THAN_COMPLAINT");
            hideModal("#traceBySerial");
            showModal("#warningMessForSerial");
            return false;
        } else if (this.traceBySerialGridData.length > this.chRecord.chQtyCh) {
            this.warningMessForSerial = this.getVariMessage("SERIAL_NUMS_CANNOT_BE_GREATER_THAN_COMPLAINT_QTY");
            hideModal("#traceBySerial");
            showModal("#warningMessForSerial");
            return false;
        }
        return true;
    }

    warningMessForLotClickOk(): void {
        hideModal("#warningMessForLot");
        showModal("#traceByLot");
    }

    warningMessForSerialClickCancel(): void {
        hideModal("#warningMessForSerial");
        showModal("#traceBySerial");
    }

    warningMessForSerialClickOk() {
        if (this.traceBySerialGridData.length > this.chRecord.chQtyCh) {
            hideModal("#warningMessForSerial");
            showModal("#traceBySerial");
        } else if (this.traceBySerialGridData.length < this.chRecord.chQtyCh) {
            hideModal("#warningMessForSerial");
            if (this.traceBySerialGridData.length == 0) {
                // this.warningMessForSerialRequired = this.vari[0].SERIAL_REQUIRED;
                // angular.element('#warningMessForSerialRequired').modal('show');
                this.messageDialogBoxService.show(this.getVariMessage("NO_SERIAL_NUMBER_WARN"), MESSAGE_DIALOG_BOX.YESNO).then(response=>{
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.processNextFromSerialModel();
                    }
                });
            } else {
                this.processNextFromSerialModel();
            }
        }
    }

    warningMessForSerialRequiredClickOk() {
        // hideModal("#warningMessForSerialRequired");
        showModal("#traceBySerial");
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutChIdentification(): void {
        let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chTypeObject.chType,
                "typeRev":      this.chTypeObject.typeRev,
                "businessUnit": this.chTypeObject.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.customerIdentificationView, uiLayoutObj.reportedByView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.customerIdentificationView) {
                            this.customerIdentificationView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.customerIdentificationView, this.customerIdentificationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.reportedByView) {
                            this.reportedByView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.reportedByView, this.reportedByView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.CHDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.chTypeObject.chType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView);
                let combinedArrayOfAllSection: TipQaUiElement[][] = this.getCombinedArrayOfAllSections();
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.vari, data);
                                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if (this.domain.isFromChUIConfig) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                }
                this.loadCustomElementsData();
                this.updateViews();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            });
        });
    }

    setAccess(): void {
        if (this.domain.isFromChUIConfig) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit: boolean = (this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus &&
                    (this.domain.isChCreating || (this.chData && !this.chData.recordAlreadyLocked)) && this.domain.relatedChTypeAllowsEdit &&
                    (this.chRecord.businessUnit && this.chRecord.businessUnit == this.userData.businessUnit));
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.chRecord.chStatus == "NEW" || this.chRecord.chStatus == "WC");
                if (!this.canEditThisStatus) {
                    switch (this.chRecord.chStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse =  false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.chPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && this.chRecord.chWhoResp && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH))) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessForChType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.chPwAdmin.allowFracasReporting != 'T')) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.quantityView = this.quantityView.filter(function (el) {
                    return el.id != element;
                });
                this.customerIdentificationView = this.customerIdentificationView.filter(function (el) {
                    return el.id != element;
                });
                this.reportedByView = this.reportedByView.filter(function (el) {
                    return el.id != element;
                });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields(): void {
        let lotQtyReadonly: string = (this.chTypeObject.lockChLotQty == 'T' && !this.domain.isChCreating) || (this.chTypeObject.lockChLotQty == 'T' && this.domain.isFromChUIConfig) ? 'T' : 'F';
        this.setElementState("chSummary", "F", "O", this.chTypeObject.forceChSummary);
        this.setElementState("chQtyCh", "F", "O", this.chTypeObject.reqComplaintQuantity);
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : "F", this.chTypeObject.customerValidate, "F");
        this.setElementState("customerType", "F", this.chTypeObject.customerTypeValidate, "F");
        this.setElementState("sourceCode", "F", this.chTypeObject.sourceValidate, "F");
        this.setElementState("fracasIdentifier", "F", this.chPwAdmin.allowFracasReporting == 'T' ? this.chTypeObject.validateFracasIdentifier : "D", "F", !this.domain.isFromChUIConfig ? "T" : "F");
        this.setElementState("institution", "F", this.chTypeObject.institutionValidate, this.chTypeObject.reqInstitution);
        // this.disableChQtyFldIfSerialized();
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType(): void {
        if (this.chTypeDomain && !this.chTypeDomain.isScreenReadOnly) {
            this.updateCustomElementValidations();
            this.chTypeObject.forceChSummary = this.lookUpUIElementById.get("chSummary").forceRequired ? "T" : "F";
            this.chTypeObject.reqComplaintQuantity = this.lookUpUIElementById.get("chQtyCh").forceRequired ? "T" : "F";
            this.chTypeObject.customerValidate = this.lookUpUIElementById.get("customerNumber").validationType;
            this.chTypeObject.customerTypeValidate = this.lookUpUIElementById.get("customerType").validationType;
            this.chTypeObject.sourceValidate = this.lookUpUIElementById.get("sourceCode").validationType;
            this.chTypeObject.validateFracasIdentifier = this.lookUpUIElementById.get("fracasIdentifier").validationType;
            this.chTypeObject.institutionValidate = this.lookUpUIElementById.get("institution").validationType;
            this.chTypeObject.reqInstitution = this.lookUpUIElementById.get("institution").forceRequired ? "T" : "F";

            this.chTypeDomain.recordEdited = true;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSections());
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSections(), this.updateChType.bind(this));
    }

    setEmptyDataSourceIfNullAndDefaultValues(criticalView: TipQaUiElement[], quantityView: TipQaUiElement[], customerIdentificationView: TipQaUiElement[], reportedByView: TipQaUiElement[], CHDrawerView: TipQaUiElement[]) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(customerIdentificationView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(quantityView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(reportedByView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(CHDrawerView);
    }

    dataModified(): void {
        if (this.chRecord.chsn ) {
            this.domain.isChUpdating = true;
            //Lock the record
            super.lockChRecord(this.chRecord.chsn);
        }
        // Store original quantity when user modifies data
        this.storeOriginalQuantityIfNeeded();
    }

    checkChQuantity(): void {
        // if (this.workOrder && this.workOrder.orderQty > 0) {
        //     if (!this.chRecord.chLotQty) {
        //         // default to WO orderQty if not already filled
        //         this.chRecord.chLotQty = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chLotQty == 1) {
        //         this.chRecord.chQtyCh = this.chRecord.chLotQty;
        //     }
        //     if (this.chRecord.chRecNum == 1) {
        //         this.chRecord.chQtyCh = this.chRecord.chRecNum;
        //     }
        //     // keep from being bigger than WO OrderQty
        //     if (this.chRecord.chLotQty && this.chRecord.chLotQty > this.workOrder.orderQty) {
        //         this.chRecord.chLotQty = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chQtyInsp && this.chRecord.chQtyInsp > this.workOrder.orderQty) {
        //         this.chRecord.chQtyInsp = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chQtyCh && this.chRecord.chQtyCh > this.workOrder.orderQty) {
        //         this.chRecord.chQtyCh = this.workOrder.orderQty;
        //     }
        // }
    }

    nullIfNotPos(num: number): number {
        if (isNaN(num) || num < 0) {
            return null;
        }
        return num;
    }

    positiveValue(): void {
        this.chRecord.chLotQty = this.nullIfNotPos(this.chRecord.chQtyCh);
        this.chRecord.chQtyCh = this.nullIfNotPos(this.chRecord.chQtyCh);
        // Store original quantity when user enters it
        this.storeOriginalQuantityIfNeeded();
        // this.checkChQuantity();
    }

    storeOriginalQuantityIfNeeded(): void {
        // Store the original quantity if not already stored and if it's a valid positive number
        if (!this.originalChQtyCh && this.chRecord.chQtyCh > 0) {
            this.originalChQtyCh = this.chRecord.chQtyCh;
        }
    }


    defaultUiFields(): void {
        this.CHDrawerView = [

        ];

        this.criticalView = [ {
            "id":                      "chSummary",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "CH_SUMMARY",
            "isVisible":               true,
            "isReadOnly":              false,
            "isRequired":              true,
            "drawRedBorder":           false,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "maxlength":               255,
            "bindValue":               "chSummary",
            "ngChangeEvent":           this.dataModified.bind(this),
            "zoomMemoEvent":           this.zoomMemoEvent.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "isSummaryElement":        true,
            "helpdoc_key":             "SUMMARY"
        },
        {
            "id":                      "chAuthor",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "AUTHOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "chAuthor",
            "isDrilldown":             true,
            "drilldownClickEvent":     this.drilldownAuthor.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "AUTHOR"
        },
        {
            "id":                      "chDateCreat",
            "elementType":             "date",
            "displayLabelID":          "DATE_CREATED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "chDateCreat",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CREATED"
        },
        {
            "id":                      "chDateAware",
            "elementType":             "date",
            "displayLabelID":          "DATE_AWARE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "chDateAware",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_AWARE"
        },
        {
            "id":                      "processDateWcl",
            "elementType":             "date",
            "displayLabelID":          "DATE_CLOSED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "processDateWcl",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CLOSED"
        },
        {
            "id":                      "product",
            "elementType":             "checkbox",
            "displayLabelID":          "PRODUCT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "product",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_CB"
        },
        {
            "id":                      "systemic",
            "elementType":             "checkbox",
            "displayLabelID":          "SYSTEMIC",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSource":              this.chRecord,
            "dataSourceName":          "chRecord",
            "bindValue":               "systemic",
            "ngChangeEvent":           this.dataModified.bind(this),
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SYSTEMIC"
        }
        ];

        this.quantityView = [
            {
                "id":                      "chQtyCh",
                "elementType":             "number",
                "displayLabelID":          "COMPLAINT_QTY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "chQtyCh",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMinValue":             0,
                "integerLen":              10,
                "floatLen":                4,
                "ngBlurEvent":             this.positiveValue.bind(this),
                "helpdoc_key":             "COMPLAINT_QTY"
            }
        ];

        this.reportedByView = [
            {
                "id":                      "reportedByName",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByName",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               80,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "reportedByOccup",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "TITLE_OCCUPATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByOccup",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "TITLE_OCCUPATION"
            },
            {
                "id":                      "reportedByAddr1",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_1",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr1",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":                35,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByAddr2",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_2",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr2",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               35,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByAddr3",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_3",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr3",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               35,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByPhone",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "PHONE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByPhone",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               25,
                "helpdoc_key":             "PHONE"
            },
            {
                "id":                      "reportedByFax",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "FAX",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByFax",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               25,
                "helpdoc_key":             "FAX"
            },
            {
                "id":                      "reportedByEmail",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "EMAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByEmail",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               100,
                "helpdoc_key":             "EMAIL_ADDRESS"
            },
            {
                "id":                      "reportedByCity",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByCity",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               25,
                "helpdoc_key":             "CITY"
            },
            {
                "id":                      "reportedByState",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "STATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByState",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               2,
                "helpdoc_key":             "STATE"
            },
            {
                "id":                      "reportedByZip",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ZIP_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByZip",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "ZIP"
            },
            {
                "id":                      "sourceCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SOURCE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "sourceCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "dropdownselection":       "sourceCodeList",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SOURCE_CODE"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               this.chPwAdmin.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "fracasIdentifier",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            }
        ];

        this.customerIdentificationView = [
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "ngChangeEvent":           this.loadCustomerDetails.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NUM"
            },
            {
                "id":                      "customerType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CUSTOMER_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "dropdownselection":       "customerTypeList",
                "bindValue":               "customerType",
                "codePropertyName":        "customerType",
                "descriptionPropertyName": "customerTypeDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_TYPE"
            },
            {
                "id":                      "customerName",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerName",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               80,
                "helpdoc_key":             "CUSTOMER_NAME"
            },
            {
                "id":                      "customerPhone",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "PHONE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerPhone",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               25,
                "helpdoc_key":             "PHONE"
            },
            {
                "id":                      "customerAddr1",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_1",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr1",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               240,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr2",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_2",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr2",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               240,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr3",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_3",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr3",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               240,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr4",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_4",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr4",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               240,
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerCity",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerCity",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "CITY"
            },
            {
                "id":                      "customerFax",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "FAX",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerFax",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               25,
                "helpdoc_key":             "FAX"
            },
            {
                "id":                      "customerCountry",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "COUNTRY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerCountry",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "COUNTRY"
            },
            {
                "id":                      "customerEmail",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "EMAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerEmail",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               240,
                "helpdoc_key":             "EMAIL_ADDRESS"
            },
            {
                "id":                      "institution",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "INSTITUTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "institution",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               40,
                "helpdoc_key":             "INSTITUTION"
            },
            {
                "id":                      "customerContact",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CONTACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerContact",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               90,
                "helpdoc_key":             "CONTACT"
            },
            {
                "id":                      "customerState",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "STATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerState",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "STATE"
            },
            {
                "id":                      "customerZip",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ZIP_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerZip",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "ZIP"
            },
            {
                "id":                      "customerHostAddressId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "HOST_ADDRESS_ID",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.chRecord,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerHostAddressId",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "HOST_ADDRESS_ID"
            }
        ];
        if (!this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.CHDrawerView);
            uiLayoutUtils.disableValidationIcons(this.criticalView);
            uiLayoutUtils.disableValidationIcons(this.quantityView);
            uiLayoutUtils.disableValidationIcons(this.reportedByView);
            uiLayoutUtils.disableValidationIcons(this.customerIdentificationView);
        }

        if (this.domain.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.criticalView,
                ...this.quantityView,
                ...this.reportedByView,
                ...this.customerIdentificationView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.chTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.chTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    loadChIdentificationData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen(): void {
        this.chRecord = this.chData.chRecord ? this.chData.chRecord : this.chRecord;
        this.populateCodes();
        this.chRecord.businessUnit = this.chRecord.businessUnit ? this.chRecord.businessUnit : this.userData.businessUnit;
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            //this.chRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if (this.domain.isChCreating && !this.domain.isFromChUIConfig) {
            this.chRecord.chAuthor = this.userData.loginId;
            this.chRecord.chWhoResp = this.userData.loginId;
            this.chRecord.chDateCreat = this.getCurrentDate();
            this.chRecord.chDateAware = this.getCurrentDate();
            this.chRecord.customerNumber = this.userData.restrictCustomer;
            this.chRecord.customerType = this.chTypeObject.dfltCustomerType;
            this.chRecord.sourceCode = this.chTypeObject.dfltSourceCode;
            this.chRecord.chQtyCh = this.chTypeObject.dfltChQtyCh;
            //this.chRecord.chLotQty = this.chTypeObject.dfltChLotQty;
            this.chRecord.chnumber = this.chTypeObject.chType + '-NEW';
            this.chRecord.systemic = "T";
            this.chRecord.chStatus = 'NEW';
            this.chRecord.chRev = 'A';
            this.chRecord.revision = 1;
            this.setHeaderInfo( this.chRecord);
            this.loadCustomerDetails();
        }
        this.formatDate();
        this.loadUILayoutChIdentification();
        this.serialTracebility();
    }

    serialTracebility(): void {
        if (this.domain && this.domain.chData && this.domain.chData.chRecord && this.domain.chData.chRecord.chStatus == "NEW") {
            if (this.domain.chData.chRecord.chSerials == "T") {
                this.disSerial = false;
            } else {
                this.disSerial = true;
            }
        } else {
            this.disSerial = true;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        this.chRecord.chDateCreat = this.chRecord.chDateCreat ? frmtDateToDate(this.chRecord.chDateCreat) : null;
        this.chRecord.chDateAware = this.chRecord.chDateAware ? frmtDateToDate(this.chRecord.chDateAware) : null;
        this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  frmtDateToDate( this.chRecord.processDateWcl) : null;
    }

    populateCodes(): void {
        let self = this;
        if (this.chData.customerTypes) {
            this.chRecord.customerTypeList = this.chData.customerTypes;
        } else {
            let params: BaseRequestDTO = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.chIdentificationService.getCustomerTypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.chRecord.customerTypeList = data.customerTypeList;
                }
            });
        }
        if (this.chRecord.customerTypeList) {
            this.chRecord.customerTypeList.sort((a, b) => (a.customerType > b.customerType) ? 1 : -1);
        }

        if (this.chTypeObject.validateFracasIdentifier != 'V') {
            this.chRecord.fracasIdentifierList = [ "" ];
        } else {
            this.chRecord.fracasIdentifierList = [];
        }

        if (!super.objectIsEmpty(this.chData) && this.chData.gFracasIdentifierList) {
            this.chData.gFracasIdentifierList.forEach(function (code) {
                self.chRecord.fracasIdentifierList.push(code.fracasIdentifier);
            });
        } else {
            let params: BaseRequestDTO = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.chIdentificationService.getFracasIdentifierList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.fracasIdentifierStringList.forEach((code) => {
                        self.chRecord.fracasIdentifierList.push(code);
                    });
                }
            });
        }

        this.chRecord.fracasIdentifierList.sort();
        this.chRecord.sourceCodeList = [ "" ];

        if (!super.objectIsEmpty(this.chData) && this.chData.sourceCodes) {
            this.chData.sourceCodes.forEach(function (code) {
                self.chRecord.sourceCodeList.push(code.sourceCode);
            });
        } else {
            let params: SourceCodeListRequestDTO = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit,
                "chType": this.chTypeObject.useSourceToTypeRel === 'T' ? this.chTypeObject.chType : null
            };
            this.chIdentificationService.getSourceCodeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.chData.sourceCodes = data.sourceList;
                    data.sourceList.forEach( (code) => {
                        self.chRecord.sourceCodeList.push(code.sourceCode);
                    });
                }
            });
        }
        this.chRecord.sourceCodeList.sort();
    }

    getCurrentDate(): Date {
        let currentDate = new Date();
        return currentDate;
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveChType().then(success => {
        //     if (success) {
        this.domain.setChTypeObject( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChTypeObject().chType;
        this.chTypeObject = this.domain.getChTypeObject();
        this.updateRecordsToElementsRelation();
        let chType = this.chTypeObject.chType;
        let typeRev = this.chTypeObject.typeRev;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView);
        let quantityView = uiLayoutUtils.getViewWithoutDataSources(this.quantityView);
        let customerIdentificationView = uiLayoutUtils.getViewWithoutDataSources(this.customerIdentificationView);
        let reportedByView = uiLayoutUtils.getViewWithoutDataSources(this.reportedByView);
        let CHDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.CHDrawerView);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "customerIdentificationView": customerIdentificationView, "reportedByView": reportedByView, "adminDrawerView": CHDrawerView };
        let uiLayoutString = stringifyWithCircularReference(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
            }
        });
        //     }
        // });
    }

    getCurrentDBTime(): Promise<Date> {
        return firstValueFrom(this.tipSharedService.angularDataService.getCurrentDBTime()).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }

    loadTraceBySerialGrid(): void {
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        if (!lodash.isEmpty(this.workOrder)) {
            this.traceBySerialGridData = this.workOrderSerials;
        // } else if (this.domain.chData.serialMaster) {
        //     this.traceBySerialGridData = this.domain.chData.serialMaster;
        } else {
            this.traceBySerialGridData = this.traceBySerialGridData ? this.traceBySerialGridData : [];
        }
        this.numberOfSn = this.traceBySerialGridData.length;
        this.disOkRemoveSerialBtn = this.numberOfSn == 0;
    }

    getTraceBySerialGridConfig(): TipGridConfig<TraceSerialGridRecod> {
        let gridConfig: TipGridConfig<TraceSerialGridRecod> = GridComponent.getGridDefaultConfig(this.traceBySerialGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getTraceBySerialGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.height = 350;
        // gridConfig.bindingOptions = {
        //     "dataSource":            'vm.results',
        //     'editing.allowUpdating': 'vm.gridcanedit',
        //     'editing.allowDeleting': 'vm.gridcanedit',
        //     'editing.allowAdding':   'vm.gridcanedit',
        // };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let currentRowIndex: number = GridHelper.gridGetRowIndexByKey(this.traceBySerialDataGrid.getGridInstance(), e.key);
            if (this.selectedRowIndex !== currentRowIndex) {
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRowIndex: number = GridHelper.gridGetRowIndexByKey(this.traceBySerialDataGrid.getGridInstance(), e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRowIndex) {
                    this.traceBySerialDataGrid.getGridInstance().saveEditData();
                    // this.saveTaskPlans(true);
                    // this.updateMemoText(e.selectedRowsData[0]);
                    // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                    // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                    this.selectedRowIndex = GridHelper.gridGetRowIndexByKey(this.traceBySerialDataGrid.getGridInstance(), e.selectedRowsData[0]);
                }
                // this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNumber;
                this.traceBySerialGridSelectedData = e.selectedRowsData ? e.selectedRowsData.map((snElement) => {
                    return snElement.serialNumber;
                }) : [];
                this.traceBySerialGridSelectedDataByTransSn = e.selectedRowsData ? e.selectedRowsData.map((snElement) => {
                    return snElement.sn;
                }) : [];
            }
            // if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
            //     e.component.selectRowsByIndexes(this.selectedRowIndex);
            // }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            // let defer = this.getCA(e.data);
            // defer.then(data => {
            //     $log.info('Received Selected Row Data: ', data);
            //     if (data.message) {
            //         this.$state.go('error', { data: data.message });
            //     }else{
            //         if(data){
            //             this.domain.setDomainData(data);
            //             this.navigateToIdentificationTab(data.caResults);
            //         }
            //     }
            // });
        };

        gridConfig.onContentReady = (e) => {
            if(this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.traceBySerialGridSelectedData = e.component.getSelectedRowsData()[0].serialNumber;
            }
        };

        return gridConfig;
    }

    columnValueChanged(e, fieldName: string): void {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
        };
    }

    populateChSerialMaster(gridData: TraceSerialGridRecod[]) {
        this.serialMasterList = [];
        for (let i = 0; i < gridData.length; i++) {
            let element: ChSerialMaster = {
                "businessUnit": this.userData.businessUnit,
                "sn":           gridData[i].serialNumber ? gridData[i].serialNumber : null
            };
            this.serialMasterList.push(element);
        }
    }

    warningClickOk(): void {
        this.doFocus();
    }

    changeState(): void {
        this.continueWithoutSaving = true;
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.resetEditFlags();
                this.navigate([this.goingToStateWithoutSaving]);
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.chRecord) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        //Need to show warning when user wants to navigate to different screen without creating a CH
                        if (!transitionInfo.goingToState.includes('chidentification') && !this.domain.isFromChUIConfig && (this.domain.isChUpdating || (this.domain.isChCreating && (this.chRecord.chsn === null || this.chRecord.chsn === undefined))) && !this.continueWithoutSaving) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            doLogout = false;
                            this.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if(response == MESSAGE_DIALOG_BOX.YES) {
                                    this.changeState();
                                }
                            });
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", transitionInfo.goingToState);
                    // this.saveDataAfterValidation();
                    if ((!transitionInfo.goingToState.includes("/app/complainthandling") || transitionInfo.goingToState.includes("/app/complainthandling/chlist")) && this.chRecord && this.chRecord.chsn > 0) {
                        super.unlockCh(this.chRecord.chsn);
                        this.domain.stateToReturn = null;
                    }
                    if (!transitionInfo.goingToState.includes('chidentification') && this.domain.isChCreating) {
                        this.domain.clearRecordSpecificDomainData();
                        this.resetEditFlags();
                        super.emptyHeaderInfo();
                    }
                    //this.domain.lockedByOther = false;
                    if (this.chRecord && this.chRecord.chsn) {
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.chRecord && this.chRecord.chsn > 0) {
                        this.saveChDataToDb(true);
                        super.unlockCh(this.chRecord.chsn);
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openCustomerFindForm() {
        this.customerFindFormComponent.loadComponent().then(customerFindForm => {
            customerFindForm.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRows: FindFormCustomerResponseDTO[]) {
        if(lodash.size(selectedRows) > 0) {
            this.chRecord.customerNumber = selectedRows[0].customer;
            this.updateCustomerInfo(selectedRows[0] as GCustomer, selectedRows[0] as unknown as GCustomerSites);
            this.dataModified();
        }
    }

    drilldownAuthor(): void {
        this.showInfoDrillDown(this.vari[0].AUTHOR, {
            drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chRecord.chAuthor,
            businessUnit: this.chRecord.businessUnit
        });
    }

    drilldownSupervisor() {
        this.showInfoDrillDown(this.vari[0].WORK_SUPERVISOR, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chRecord.workSupervisor,
            businessUnit: this.chRecord.businessUnit
        });
    }

    drilldownBuyer() {
        this.showInfoDrillDown(this.vari[0].PART_BUYER, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.BUYER,
            drilldownValue: this.chRecord.ncBuyer,
            businessUnit: this.chRecord.businessUnit
        });
    }

    drilldownPlanner() {
        this.showInfoDrillDown(this.vari[0].PART_PLANNER, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.PLANNER,
            drilldownValue: this.chRecord.planner,
            businessUnit: this.chRecord.businessUnit
        });
    }

    //for RI modal
    // moveTraceToAssign() {
    //     this.moveGridData(this.moveData, this.traceGridData, this.assignGridData);
    // }

    // moveAssignToTrace() {
    //     this.moveGridData(this.moveData, this.assignGridData, this.traceGridData);
    // }

    // moveGridData(moveData, fromGridData, toGridData) {
    //     if (moveData) {
    //         for (let i = 0; i < moveData.length; i++) {
    //             toGridData.push(moveData[i]);
    //             fromGridData.splice(moveData[i], 1);
    //         }
    //     }
    // }
    //for RI modal
    // getTraceableGridConfig(tracebilityMode) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     if (tracebilityMode == 'RI') {
    //         gridConfig.columns = this.chIdentificationService.getTraceGridColumnsRI(this.vari[0]);
    //     } else {
    //         gridConfig.columns = this.chIdentificationService.getTraceGridColumnsWO(this.vari[0]);
    //     }

    //     gridConfig.height = 200;
    //     gridConfig.scrolling = {
    //         "mode": 'infinite'
    //     };
    //     gridConfig.selection = {
    //         "mode": 'multiple'
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClickForTrace', e);
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             this.setDataToGlobalVar(e);
    //         }
    //     };
    //     gridConfig.onSelectionChanged = (e) => {
    //         $log.info('onSelectionChanged', e);
    //         this.setDataToGlobalVar(e);
    //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    //         // }
    //     };

    //     gridConfig.showBorders = true;

    //     return gridConfig;
    // }

    // setDataToGlobalVar(e) {
    //     this.moveData = e.component.getSelectedRowsData();
    // }

    // getSelectChLetterGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.chIdentificationService.getSelectChLetterGridColumns(this.vari[0]);
    //     gridConfig.height = 200;
    //     gridConfig.scrolling = {
    //         "mode": 'infinite'
    //     };
    //     gridConfig.selection = {
    //         "mode": 'multiple'
    //     };

    //     gridConfig.showBorders = true;

    //     return gridConfig;
    // }

    // saveAllocateDeallocateTraceable() {
    //     if (this.assignGridData && this.assignGridData.length > 0) {
    //         if (this.chData.chlines && this.chData.chlines.length > 0) {
    //             angular.element("#selectChLetterModal").modal("show");
    //             this.selectChLetterGridConfig = this.getSelectChLetterGridConfig();
    //             this.chLetterListGridData = this.chData.chlines;
    //         } else {
    //             this.saveAssociatedTracebility();
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_SN;
    //         angular.element("#warningMessChIdent").modal("show");
    //     }
    // }

    // saveAssociatedTracebility() {
    //     if (this.tracebilityMode == 'RI') {
    //         this.saveReceiverTracebility();
    //     } else {
    //         this.saveWorkOrderTracebility();
    //     }
    // }

    changeDatesToDbCompatibleFormat(chRecord: ChIdentification): void {
        if (chRecord.chDateCreat) {
            chRecord.chDateCreat = dateToFrmtDate(chRecord.chDateCreat);
        } else {
            chRecord.chDateCreat = $('#chDateCreat').val() ? $('#chDateCreat').val() as string : null;
        }
        if (chRecord.chDateAware) {
            chRecord.chDateAware = dateToFrmtDate(chRecord.chDateAware);
        } else {
            chRecord.chDateAware = $('#chDateAware').val() ? $('#chDateAware').val() as string : null;
        }
        this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  dateToFrmtDateDetailed( this.chRecord.processDateWcl) : null;
    }

    addLinkedSerials(serialNumbers: string[]): void {
        let qty: number = serialNumbers.length;

        // Store original quantity before modifying
        this.storeOriginalQuantityIfNeeded();

        // ROBUST APPROACH: Always preserve original quantity if user manually entered one
        // and serial count is 0 (i.e., all serials were removed)
        if (this.originalChQtyCh > 0 && qty === 0) {
            // User had originally entered a quantity and now all serials are removed
            // Preserve the original quantity regardless of serialization status
            this.chRecord.chQtyCh = this.originalChQtyCh;
        } else if (this.chRecord.chSerials === 'F' && this.originalChQtyCh > 0) {
            // For explicitly non-serialized items, always preserve original quantity
            this.chRecord.chQtyCh = this.originalChQtyCh;
        } else {
            // For truly serialized items or when no original quantity exists, use serial count
            this.chRecord.chQtyCh = qty;
        }

        this.serialsAlreadyAssigned = (qty > 0);
        this.isTraceBySerial = true;
        for (let i = 0; i < serialNumbers.length; i++) {
            let element = {
                "businessUnit":      this.userData.businessUnit,
                "transactSn":        0,
                "serialNumber":      serialNumbers[i],
                "dateCode":          null,
                "heatCode":          null,
                "lotCode":           null,
                "quantity":          1,
                "modLinkTransactSn": null,
                "modLinkFrom":       null
            };
            this.serialMasterList.push(element);
        }
    }

    // disableChQtyFldIfSerialized() {
    //     if (this.chRecord && this.chRecord.chsn > 0 && this.chRecord.chSerials == "T") {
    //         this.lookUpUIElementById.chQtyCh.isReadOnly = true;
    //     }
    // }

    displayErrorMessage(message: string): void {
        this.warningMessage = message;
        showModal("#warningMessChIdent");
    }

    loadCustomerDetails(): void {
        this.dataModified();

        if (this.chRecord.customerNumber) {
            let params1: CustomerRequestDTO = {
                "customerNumber": this.chRecord.customerNumber,
                "businessUnit":   this.userData.businessUnit
            };
            this.chIdentificationService.getCustomerData(params1).subscribe(data1 => {
                if (data1.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data1.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let customer: GCustomer = data1.customer ? data1.customer : {};
                    let customerSite: GCustomerSites = data1.customerSite ? data1.customerSite : {};
                    this.updateCustomerInfo(customer, customerSite);
                }
            });
        } else {
            let customer: GCustomer = {};
            let customerSite: GCustomerSites = {};
            this.updateCustomerInfo(customer, customerSite);
        }
    }

    /**
     * Validates all part numbers when customer changes.
     * Clears any part numbers that don't match the new customer relationship.
     */
    validatePartNumbersOnCustomerChange(): void {
        let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();

        // Check if parameter is enabled
        if (chTypeObj.useCustomerToPartRel !== 'T') {
            return; // Feature disabled, no validation needed
        }

        // Check if customer is selected
        if (!this.chRecord?.customerNumber || this.chRecord.customerNumber.trim() === '') {
            // No customer selected, clear all part numbers
            this.clearAllPartNumbers();
            return;
        }

        // Check if there are any product complaints with part numbers
        if (!this.chData?.chProductComplaint || this.chData.chProductComplaint.length === 0) {
            return; // No product complaints to validate
        }

        // Collect all part numbers for validation
        let invalidPartNumbers: { index: number, partNumber: string, letter: string }[] = [];
        let validationPromises: Promise<boolean>[] = [];

        this.chData.chProductComplaint.forEach((complaint, index) => {
            if (complaint.product?.partNumber && complaint.product.partNumber.trim() !== '') {
                let params: ValidateCustomerPartRelationRequestDTO = {
                    "partNumber": complaint.product.partNumber,
                    "customerNumber": this.chRecord.customerNumber,
                    "businessUnit": this.userData.businessUnit
                };

                let validationPromise = new Promise<boolean>((resolve) => {
                    this.chProductComplaintService.validateCustomerPartRelation(params)
                        .subscribe({
                            next: (data: ValidateCustomerPartRelationResponseDTO) => {
                                if (!data.isValid) {
                                    invalidPartNumbers.push({
                                        index: index,
                                        partNumber: complaint.product.partNumber,
                                        letter: complaint.product.chLetter || `Letter ${index + 1}`
                                    });
                                }
                                resolve(data.isValid);
                            },
                            error: (error) => {
                                $log.error("Error validating customer-part relation on customer change:", error);
                                resolve(false);
                            }
                        });
                });

                validationPromises.push(validationPromise);
            }
        });

        // Wait for all validations to complete
        if (validationPromises.length > 0) {
            Promise.all(validationPromises).then(() => {
                if (invalidPartNumbers.length > 0) {
                    // Show warning message - user must update part numbers before saving
                    let warningMessage = this.getVariMessage("PART_NUMBER_CUSTOMER_RELATION_INVALID");

                    // Display warning with OK button only
                    // The user must manually fix the part numbers - save will be blocked automatically
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);

                    // Note: We do NOT clear customer or part numbers here.
                    // The user can see the warning and manually update the part numbers.
                    // The save operation will be blocked by validateCustomerPartRelationBeforeSave().
                }
            });
        }
    }

    /**
     * Helper method to clear all part numbers in all product complaint letters
     * Forces Angular change detection by reassigning the product objects
     */
    private clearAllPartNumbers(): void {
        if (this.chData?.chProductComplaint && this.chData.chProductComplaint.length > 0) {
            this.chData.chProductComplaint.forEach((complaint, index) => {
                if (complaint?.product) {
                    // Clear the values
                    complaint.product.partNumber = "";
                    complaint.product.partDescription = "";

                    // Force change detection by creating a new product object reference
                    // This ensures Angular detects the change even if the component is in another tab
                    this.chData.chProductComplaint[index].product = {...complaint.product};
                }
            });

            // Also update domain's reference to ensure all components see the change
            if (this.domain?.chData?.chProductComplaint) {
                this.domain.chData.chProductComplaint = [...this.chData.chProductComplaint];
            }
        }
    }

    /**
     * Clears both customer and all part numbers when customer-part validation fails.
     * This ensures consistent state across Identification and Product Complaint tabs.
     * Per requirement: "Do NOT save the newly chosen Customer. Reset Customer = BLANK"
     */
    private clearCustomerAndPartNumbers(): void {
        $log.info("ChIdentification: Clearing customer and all part numbers due to invalid relation");

        // Clear customer information in chRecord
        if (this.chRecord) {
            this.chRecord.customerNumber = "";
            this.chRecord.customerName = "";
            this.chRecord.customerSite = "";

            // Clear any other customer-dependent fields
            if (this.chRecord.customerAddress1) {
                this.chRecord.customerAddress1 = "";
            }
            if (this.chRecord.customerAddress2) {
                this.chRecord.customerAddress2 = "";
            }
            if (this.chRecord.customerCity) {
                this.chRecord.customerCity = "";
            }
            if (this.chRecord.customerState) {
                this.chRecord.customerState = "";
            }
            if (this.chRecord.customerZip) {
                this.chRecord.customerZip = "";
            }
            if (this.chRecord.customerCountry) {
                this.chRecord.customerCountry = "";
            }
        }

        // Clear all part numbers using existing method
        this.clearAllPartNumbers();

        // Update domain reference to ensure all components see the change
        if (this.domain?.chData?.chRecord) {
            this.domain.chData.chRecord = {...this.chRecord};
        }

        // Persist cleared part numbers to backend immediately
        this.saveProductComplaintsToBackend();
    }

    /**
     * Saves the product complaint data to backend after clearing part numbers.
     * This ensures the cleared state is persisted and won't be overwritten on reload.
     * Uses the same DTO structure as chProductComplaint component save flow.
     */
    private saveProductComplaintsToBackend(): void {
        if (!this.chData?.chProductComplaint || this.chData.chProductComplaint.length === 0) {
            $log.info("ChIdentification: No product complaints to save");
            return;
        }

        // Build save request using ChProductComplaintListDTO (same as ProductComplaint tab)
        let params: ChProductComplaintListDTO = {
            chsn: this.chRecord.chsn,
            businessUnit: this.userData.businessUnit,
            chProductComplaint: this.chData.chProductComplaint  // Send all cleared product complaints
        };

        $log.info("ChIdentification: Saving cleared product complaints to backend");

        // Save to backend using Product Complaint service
        this.chProductComplaintService.saveChProductComplaint(params).subscribe({
            next: (response) => {
                $log.info("ChIdentification: Product complaints successfully saved to backend");
                // Update chData with response to ensure consistency
                if (response?.chProductComplaint) {
                    this.chData.chProductComplaint = response.chProductComplaint;
                    this.domain.chData.chProductComplaint = response.chProductComplaint;
                }
            },
            error: (error) => {
                $log.error("ChIdentification: Error saving product complaints to backend:", error);
                this.messageDialogBoxService.show(
                    this.getVariMessage("ERROR_SAVING_PRODUCT_COMPLAINTS") || "Error saving cleared part numbers",
                    MESSAGE_DIALOG_BOX.OK
                );
            }
        });
    }

    /**
     * Reverts customer back to the original saved value when user cancels the change.
     * This keeps the original customer and part numbers unchanged.
     * Uses chRecordOrig which contains the last persisted state.
     */
    private revertToOriginalCustomer(): void {
        $log.info("ChIdentification: Reverting to original customer - user cancelled change");

        // Use chRecordOrig which holds the last saved/loaded record state
        if (this.chRecordOrig?.customerNumber) {
            // Revert customer to original value from last save
            this.chRecord.customerNumber = this.chRecordOrig.customerNumber;

            // Re-fetch the original customer's details to restore all customer-dependent fields
            let params: CustomerRequestDTO = {
                "customerNumber": this.chRecordOrig.customerNumber,
                "businessUnit": this.userData.businessUnit
            };

            this.chIdentificationService.getCustomerData(params).subscribe(data => {
                if (!data.message) {
                    let customer: GCustomer = data.customer ? data.customer : {};
                    let customerSite: GCustomerSites = data.customerSite ? data.customerSite : {};
                    this.updateCustomerInfo(customer, customerSite);

                    $log.info("ChIdentification: Original customer restored");
                }
            });
        } else {
            // No original customer (new record or customer was blank)
            this.chRecord.customerNumber = "";
            let customer: GCustomer = {};
            let customerSite: GCustomerSites = {};
            this.updateCustomerInfo(customer, customerSite);
        }
    }

    /**
     * Validates all part numbers in CH Product Complaint section before save.
     * If parameter is enabled and any part number is invalid for the selected customer:
     * - Shows popup warning
     * - Blocks save operation
     * - Resets the invalid part number(s) after user clicks OK
     * Returns Promise<boolean> - true if valid, false if invalid
     */
    validateCustomerPartRelationBeforeSave(): Promise<boolean> {
        return new Promise<boolean>((mainResolve) => {
        let chTypeObj = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();

        // Check if parameter is enabled
        if (chTypeObj.useCustomerToPartRel !== 'T') {
            mainResolve(true); // Parameter OFF - no validation needed
            return;
        }

        // Check if there are any product complaints with part numbers
        if (!this.chData?.chProductComplaint || this.chData.chProductComplaint.length === 0) {
            mainResolve(true); // No product complaints to validate
            return;
        }

        // Check if any part numbers exist
        let hasPartNumbers = this.chData.chProductComplaint.some(complaint =>
            complaint.product?.partNumber && complaint.product.partNumber.trim() !== ''
        );

        // If there are part numbers but no customer, validation fails
        if (hasPartNumbers && (!this.chRecord?.customerNumber || this.chRecord.customerNumber.trim() === '')) {
            let warningMessage = "Please select a customer before saving. Part numbers require a customer to be specified.";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                mainResolve(false);
            });
            return;
        }

        // If no part numbers, allow save
        if (!hasPartNumbers) {
            mainResolve(true);
            return;
        }

        // Collect all part numbers and their indices for validation
        let invalidPartNumbers: { index: number, partNumber: string, letter: string }[] = [];
        let validationPromises: Promise<boolean>[] = [];

        this.chData.chProductComplaint.forEach((complaint, index) => {
            if (complaint.product?.partNumber && complaint.product.partNumber.trim() !== '') {
                let params: ValidateCustomerPartRelationRequestDTO = {
                    "partNumber": complaint.product.partNumber,
                    "customerNumber": this.chRecord.customerNumber,
                    "businessUnit": this.userData.businessUnit
                };

                let validationPromise = new Promise<boolean>((resolve) => {
                    this.chProductComplaintService.validateCustomerPartRelation(params)
                        .subscribe({
                            next: (data: ValidateCustomerPartRelationResponseDTO) => {
                                if (!data.isValid) {
                                    invalidPartNumbers.push({
                                        index: index,
                                        partNumber: complaint.product.partNumber,
                                        letter: complaint.product.chLetter || `Letter ${index + 1}`
                                    });
                                }
                                resolve(data.isValid);
                            },
                            error: (error) => {
                                $log.error("Error validating customer-part relation on customer change:", error);
                                resolve(false);
                            }
                        });
                });

                validationPromises.push(validationPromise);
            }
        });

        // Wait for all validations to complete
        if (validationPromises.length > 0) {
            Promise.all(validationPromises).then(() => {
                if (invalidPartNumbers.length > 0) {
                    // Show warning message
                    let warningMessage = this.getVariMessage("PART_NUMBER_CUSTOMER_RELATION_INVALID");

                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                        // Do NOT clear part numbers - user must manually fix the issue
                        // Save is blocked by returning false
                        mainResolve(false);
                    });
                } else {
                    // All validations passed
                    mainResolve(true);
                }
            });
        } else {
            // No part numbers to validate
            mainResolve(true);
        }
        });
    }

    updateCustomerInfo( customer: GCustomer, customerSite: GCustomerSites ): void {
        this.chRecord.customerName = customer.customerName;
        this.chRecord.customerAddr1 = customerSite.address1;
        this.chRecord.customerAddr2 = customerSite.address2;
        this.chRecord.customerAddr3 = customerSite.address3;
        this.chRecord.customerAddr4 = customerSite.address4;
        this.chRecord.customerCity = customerSite.city;
        this.chRecord.customerState = customerSite.state;
        this.chRecord.customerZip = customerSite.postalCode;
        this.chRecord.customerPhone = customerSite.phoneNumber;
        this.chRecord.customerFax = customerSite.faxNumber;
        this.chRecord.customerEmail = customerSite.emailAddress;
        this.chRecord.customerHostAddressId = customerSite.hostAddressId;
        this.chRecord.customerCountry = customerSite.country;
        this.chRecord.institution = customerSite.institution;
    }

    twoPaneDone(): void {

    }

    traceBySerialCancel(): void {
        this.traceBySerialGridData = [...this.serialMasterList];
        this.numberOfSn = this.traceBySerialGridData.length;
    }

}

export { ChIdentificationComponent as ChIdentification };
