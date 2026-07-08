'use strict';
import { Router, RouterModule } from '@angular/router';
import $log from 'hlog';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { ReceivingInspectionProcessDomain } from './receivingInspectionProcess.domain';
import { ReceivingInspectionService } from './receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, signal, viewChild, effect, inject } from '@angular/core';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionCommonController } from './receivingInspectionCommonController';
import lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateDetailed } from '../../utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { UpdateAssociatedInventoriesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateAssociatedInventoriesRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { RiTransactWithInventoriesDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactWithInventoriesDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RITransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model';
import { RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { RIInitiation } from './receivingInspectionModals/RIInitiation/RIInitiation.component';
import { RISerialNumber } from './receivingInspectionModals/RISerialNumber/RISerialNumber.component';
import { RITraceability } from './receivingInspectionModals/RITraceability/RITraceability.component';
import { RISkipLot } from './receivingInspectionModals/RISkipLot/RISkipLot.component';
import { RiNcHistory } from './receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { RIInventoryMaster } from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.component';
import { RiSelectSI } from './receivingInspectionModals/riSelectSI/riSelectSI.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { SourceCreateComponent } from '../sourceInspection/sourceCreate/sourceCreate.component';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
import { RIIdentificationRequestDTO } from '../../common/dataservice/dto/rIIdentificationRequestDTO.model';
import { isNullOrEmpty, isNullOrUndefined, objectIsEmpty } from '../../utils/objectUtils';
import {ValueChangedEvent} from "devextreme/ui/text_box";
import { AgentsInfoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model';
import { RiTraceableElementSelect } from './receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.component';
import { RICriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model';
import { ReceivingInspectionListService } from './receivingInspectionList/receivingInspectionList.service';
import { QueryBuilderQueryType, QuerySourceType } from '../tipBasicComponents/query-builder/query-builder.types';
import { RiSkipLotRequestDTO } from '../../common/dataservice/dto/riSkipLotRequestDTO.model';
import { SiCreateResponseDTO } from '../../common/dataservice/dto/siCreateResponseDTO.model';
import { TipNavigationEvent } from '../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
import { AuditTrailCustomDataParams, TipAuditTrailComponent } from '../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { TipNavigationBarComponent } from '../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';
@Component({
    selector: 'receiving-inspection',
    templateUrl: './receivinginspection.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxTextBoxModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        WarehouseFindFormComponent,
        PartGroupFindFormComponent,
        CommodityFindFormComponent,
        OperationFindFormComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent,
        ManufacturerFindFormComponent,
        PartFamilyFindFormComponent,
        TipEmailReportComponent,
        RIInitiation,
        RISerialNumber,
        RITraceability,
        RISkipLot,
        RiNcHistory,
        RIInventoryMaster,
        RiSelectSI,
        RiTraceableElementSelect,
        TipAuditTrailComponent,
        TipNavigationBarComponent,
        SourceCreateComponent
    ]
})
export class ReceivingInspection extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    // TFS 2630672 — gates RI record-lock subscription cleanup on destroy.
    private readonly featureFlagService = inject(FeatureFlagService);
    override domain: ReceivingInspectionProcessDomain;
    refreshDataSource = signal<number>(0);
    RIPurchasingDetailsGridContainer: string;
    keyDataGridContainer: string;
    inspectionTypeList = signal<any[]>([]);
    resolveInventoryPromise: any;
    invalidInventoryListGridContainer:string;
    isModifyKeyDataOkClicked: boolean;
    skipUsingSourceInspection: boolean;
    skipUsingCertifiedSupPart: boolean;
    sourceInspectionUsed: string;
    keyDataGridDataSource: TipGridDataSource<RiTransactDTO>;
    purchaseDetailsGridDataSource: TipGridDataSource<any>;
    keyDataGridData: RiTransactDTO[];
    keyDataModified: boolean;
    keyDataModifiedRow: any;
    keyDataSavedRow: any;
    keyDataGridConfig: TipGridConfig<RiTransactDTO>;
    thisContext: ReceivingInspection;
    receivingInspectionModifyKeyResultRowData: any[];
    documentReversalAskComments = signal<boolean>(false);
    documentReversalCommentModel: string;
    documentEditClosedCommentModel: string;
    documentReversalWarning = signal<string>('');
    inspectionRequiredModalWarning: string;
    deltekUnitOfMeasure:boolean = false;
    documentReversalCommentsContainer = viewChild.required<DxHtmlEditorComponent>('documentReversalCommentsContainer');
    documentEditClosedCommentsContainer = viewChild.required<DxHtmlEditorComponent>('documentEditClosedCommentsContainer');
    previewCriteriaModal = viewChild.required<ElementRef>('previewCriteria');
    modifyKeyDataModal = viewChild.required<ElementRef>('modifyKeyDataModal');
    purchasingDetails = viewChild.required<ElementRef>('purchasingDetails');
    riProcessReportModal = viewChild.required<ElementRef>('RiProcessReportModal');
    keyDataGridComponent = viewChild.required<GridComponent>('keyDataGrid');
    purchasingDetailsGridComponent = viewChild.required<GridComponent>('purchasingDetails');
    partNumberFindFormSignal = viewChild(PartNumberFindFormComponent);
    tipEmailReportComponent = viewChild.required<TipEmailReportComponent>(TipEmailReportComponent);
    warehouseFindFormSignal = viewChild(WarehouseFindFormComponent);
    partGroupFindFormSignal = viewChild(PartGroupFindFormComponent);
    commodityFindFormSignal = viewChild(CommodityFindFormComponent);
    operationFindFormSignal = viewChild(OperationFindFormComponent);
    customerFindFormSignal = viewChild(CustomerFindFormComponent);
    supplierFindFormSignal = viewChild(SupplierFindFormComponent);
    manufacturerFindFormSignal = viewChild(ManufacturerFindFormComponent);
    partFamilyFindFormSignal = viewChild(PartFamilyFindFormComponent);
    dataSegmentFindFormSignal = viewChild(DataSegmentFindFormComponent);
    riInitiationModalSignal = viewChild(RIInitiation);
    riSerialModalSignal = viewChild(RISerialNumber);
    riTraceabilityModalSignal = viewChild(RITraceability);
    riSkipLotModalSignal = viewChild(RISkipLot);
    riNcHistoryModalSignal = viewChild(RiNcHistory);
    riInventoryMasterModalSignal = viewChild(RIInventoryMaster);
    riSelectSIModalSignal = viewChild(RiSelectSI);
    traceableElementSelectModalSignal = viewChild(RiTraceableElementSelect);
    tipDownloadFileComponent = viewChild.required<TipDownloadFileComponent>(TipDownloadFileComponent);
    clauseIdNotesHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>("ClauseNoteEditor");
    poLineTextHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>("poLineTextEditor");
    poLineHeaderTextHtmlEditorComponent = viewChild.required<DxHtmlEditorComponent>("poLineHeaderTextEditor");
    clauseIdNotesAttachmentComponent = viewChild.required<TipAttachmentBarComponent>("ClauseIdNotesAttachmentbar");
    poLineAttachmentbarComponent = viewChild.required<TipAttachmentBarComponent>("poLineAttachmentbar");
    poLineHeaderTextAttachmentComponent = viewChild.required<TipAttachmentBarComponent>("poLineHeaderTextAttachmentbar");
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    auditTrailComponentSignal = viewChild(TipAuditTrailComponent);
    sourceCreateModal = new LazyLoadedChildHelper<SourceCreateComponent>();
    sourceCreateModalSignal = viewChild(SourceCreateComponent);

    constructor( public receivingInspectionService: ReceivingInspectionService,  public receivingInspectionDomain : ReceivingInspectionProcessDomain,
        public notificationService: NotificationService, public tipShardService: TipSharedService,
        public receivingInspectionListService: ReceivingInspectionListService, router: Router) {
        super('receivingInspection',  receivingInspectionService, receivingInspectionDomain, notificationService, tipShardService, false, router);

        // Setup effect() blocks for LazyLoadedChildHelper components
        // FindForm components
        effect(() => {
            const element = this.partNumberFindFormSignal();
            if (element) {
                this.domain.partNumberFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.warehouseFindFormSignal();
            if (element) {
                this.domain.warehouseFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.partGroupFindFormSignal();
            if (element) {
                this.domain.partGroupFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.commodityFindFormSignal();
            if (element) {
                this.domain.commodityFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.operationFindFormSignal();
            if (element) {
                this.domain.operationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.customerFindFormSignal();
            if (element) {
                this.domain.customerFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.supplierFindFormSignal();
            if (element) {
                this.domain.supplierFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.manufacturerFindFormSignal();
            if (element) {
                this.domain.manufacturerFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.partFamilyFindFormSignal();
            if (element) {
                this.domain.partFamilyFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.dataSegmentFindFormSignal();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        // Modal components
        effect(() => {
            const element = this.riInitiationModalSignal();
            if (element) {
                this.domain.riInitiationModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riSerialModalSignal();
            if (element) {
                this.domain.riSerialModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riTraceabilityModalSignal();
            if (element) {
                this.domain.riTraceabilityModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riSkipLotModalSignal();
            if (element) {
                this.domain.riSkipLotModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riNcHistoryModalSignal();
            if (element) {
                this.domain.riNcHistoryModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riInventoryMasterModalSignal();
            if (element) {
                this.domain.riInventoryMasterModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riSelectSIModalSignal();
            if (element) {
                this.domain.riSelectSIModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.traceableElementSelectModalSignal();
            if (element) {
                this.domain.traceableElementSelectModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        // Local LazyLoadedChildHelper components
        effect(() => {
            const element = this.auditTrailComponentSignal();
            if (element) {
                this.auditTrailComponent.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.sourceCreateModalSignal();
            if (element) {
                this.sourceCreateModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }


    ngOnInit(): void {
        super.onInit();
        this.thisContext = this;
        this.RIPurchasingDetailsGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_PURCHASING_DETAILS_GRID_CONTAINER;
        this.inspectionTypeList.set([ 'F', 'L', 'P', 'E' ]);
        this.keyDataGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MODIFY_KEY_DATA_GRID_CONTAINER;

        this.domain.currentKeyDataResults = [];
        this.domain.currentSelectedKeyDataIndex = 0;
        this.domain.currentSelectedKeyData = {};
        this.resolveInventoryPromise;
        this.invalidInventoryListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVALID_INVENTORY_LIST_GRID_CONTAINER;
        this.riSubTierAssociationsToSave = [];
        this.isModifyKeyDataOkClicked = false;
        this.validMatchingSiWithReceiver = true;
        this.state = this.tipShardService.stateInfoService.getCurrentState();
        this.getDeltekAgentOptionInfo();

        this.activate();
        this.subscribeToEventQueueService(this.domain, "SHOW_EDIT_CLOSED_COMMENT_MODAL", () => {
            this.showEditClosedCommentModal();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_IDENTIFICATION_FIELDS', () => {
            this.updateIdentificationTabFields();
        });

        this.subscribeToEventQueueService(this.domain, 'LOAD_CRITERIA_BEFORE_INITIATE', () => {
            // BUGFIX: Server Environment Race Condition Fix
            // On server environments, there's a timing issue where isInitiationStarted flag gets reset to false
            // between when it's set by the child component and when handlePreviewCriteria() checks it.
            // This causes the modal hide event to call cancelChanges() which resets the flag,
            // resulting in missing 'initialize' and 'autoChangeStatusToStarted' parameters in the API call.
            // Reinforcing the flag here ensures it stays true throughout the criteria loading process.
            this.domain.isInitiationStarted = true;

          //  this.updateIdentificationTabFieldsAndHideModal();
            this.hideRiInitiationModal();
            this.previewCriteriaFields = lodash.cloneDeep(this.domain.modifiedRiIdentRec.riRecord);
            this.handlePreviewCriteria();
        });

        this.subscribeToEventQueueService(this.domain, 'START_RI_INITIATION', () => {
            this.startInitiation();
        });

        this.subscribeToEventQueueService(this.domain, 'COMPLETE_RI_INITIATION', () => {
            this.completeInitiation();
        });
    }

    ngAfterViewInit(): void {
        this.domain.tipEmailReportComponent = this.tipEmailReportComponent();
        this.keyDataGridDataSource = new TipGridDataSource(
            this.domain.getOriginalKeyDataGridResult.bind(this.domain),
            this.domain.getCurrentKeyDataGridResult.bind(this.domain),
            this.domain.getCurrentKeyData.bind(this.domain),
            this.domain.getCurrentKeyDataIndex.bind(this.domain),
            this.domain.setCurrentKeyDataGridResult.bind(this.domain),
            this.domain.setCurrentKeyData.bind(this.domain),
            this.domain.setCurrentKeyDataIndex.bind(this.domain)
        );

        // this.purchaseDetailsGridDataSource = new TipGridDataSource(
        //     this.domain.getOriginalPurchaseDetailsGridResult.bind(this.domain),
        //     this.domain.getCurrentPurchaseDetailsGridResult.bind(this.domain),
        //     this.domain.getCurrentPurchaseDetails.bind(this.domain),
        //     this.domain.getCurrentPurchaseDetailsIndex.bind(this.domain),
        //     this.domain.setCurrentPurchaseDetailsGridResult.bind(this.domain),
        //     this.domain.setCurrentPurchaseDetails.bind(this.domain),
        //     this.domain.setCurrentPurchaseDetailsIndex.bind(this.domain)
        // );

        this.auditTrailComponent.loadComponent();
        this.setEditorConfigDocRev();
        this.setEditorConfigDocEdit();
    }

    ngOnDestroy(): void {
        // TFS 2630672 (feature-flagged): clean up RI record-lock subscriptions so a stale lock event
        // cannot pop an RI dialog over another module. Disabled → original behavior (no cleanup here).
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.RI_LOCK_CLEANUP_ON_DESTROY)) {
            this.cleanupRecordLockSubscriptions();
        }
        super.onDestroy();
    }

    /**
     * Removes every record-lock WebSocket subscription belonging to the RI module when the
     * RI screen is torn down. Without this the "RI<risn><BU>" topic lingers after navigating
     * away (e.g. to the SFE dashboard), the global NotificationService re-arms it on reconnect,
     * and a lock event from another user pops an RI record-lock dialog over SFE (task 2630672).
     *
     * The subscriptions are registered by the RI tab controllers (List, Identification,
     * Criteria, Result) via subscribeRecordLockUpdate(), so each entry's scope is the owning
     * tab - NOT this shell component. We therefore unsubscribe each entry using its OWN stored
     * scope (the NotificationService matches subscriptions by scope.name); passing `this` would
     * match nothing and leave the topic live. The RI domain owns this list exclusively, so it
     * is safe to clear it entirely.
     */
    private cleanupRecordLockSubscriptions(): void {
        if (!this.notificationService) { return; }
        const subscribers = this.domain?.topicSubscribers ?? [];
        for (let i = subscribers.length - 1; i >= 0; i--) {
            this.notificationService.unsubscribe(subscribers[i].topic, subscribers[i].scope);
            subscribers.splice(i, 1);
        }
    }

    getDeltekAgentOptionInfo() {
        let params: AgentsInfoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "serviceType": "DELTEK"

        }
        firstValueFrom(this.receivingInspectionService.getAgentInfo(params)).then(data=>{
            if (data.message){

            } else {
                let agentInfo = data.agentInfoList;
                let receiverAgent = agentInfo.filter(item =>  item.agentType == "Receiver");
                let optionsKey = 'TDeltekToQAOptions.Data';
                this.deltekUnitOfMeasure = receiverAgent[0].interfaceOptions[optionsKey].UnitOfMeasureControl
            }
        });
    }

    disabledInitiate(){
    return this.domain.isScreenReadOnly
        || this.domain.isIdentificationTabEdited
        || this.domain.readOnlyRiRecord
        || this.getInspStatus() != 'W'
        || this.domain.lockedByOther
        || this.tipSharedService.stateInfoService.getCurrentState() == '/app/receivinginspection/receivinginspectionlist'
        || this.domain.isInitiationStarted;
    }

    activate() {
        super.activate();
    }

    areNavigationButtonsHidden(): boolean {
        return  this.tipSharedService.stateInfoService.getCurrentState() == '/app/receivinginspection/receivinginspectionlist';
    }

    navigationClicked(data: TipNavigationEvent): void {
        this.setRecord(data.record);
    }

    setRecord(record) {
        this.domain.currentSelectedRI = record ?? {};
        this.domain.setReadOnlyRiRecord(this.isReadOnlyInspectionRecord());
        this.domain.setPreviewCriteriaLoaded(false);
        this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
    }

    allowPrev() {
        return !this.domain.recordIsEdited ;
    }

    allowNext() {
        return !this.domain.recordIsEditedSignal();
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEditedSignal() && !this.domain.readOnlyRiRecord;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEditedSignal() && !this.domain.readOnlyRiRecord;
    }

    showPreviewCriteria() {
        return !objectIsEmpty(this.domain.currentSelectedRI);
    }

    cancelChanges() {
        // Call domain's cancel changes first
        this.domain.cancelChanges();

        // If the record status was changed to "S" during initiation, revert it back to "W"
        // This is especially important when cancelling from any tab after initialization
        if ((this.domain.isInitiationCanceled ||
            (this.domain.modifiedRiIdentRec?.riRecord?.inspStatus === "S" &&
            (this.domain.isPendingInitialization))) &&
            this.domain.modifiedRiIdentRec &&
            this.domain.modifiedRiIdentRec.riRecord) {
            // Call the existing reverseRiRecord API
            let params = {
                risn: this.domain.modifiedRiIdentRec.riRecord.risn,
                businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                revertInitiatedStatus: true  // New flag to indicate this is an initiation reversal
            };


            this.receivingInspectionService.riReverseRiRecord(params)
                .subscribe(data => {
                    // Update client-side status directly in both places to ensure consistency
                    if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                        this.domain.modifiedRiIdentRec.riRecord.inspStatus = "W";
                    }

                    // Also update currentSelectedRI to keep them in sync
                    if (this.domain.currentSelectedRI) {
                        this.domain.currentSelectedRI.inspStatus = "W";
                    }

                    if (this.domain.riIdentRec && this.domain.riIdentRec.riRecord) {
                        this.domain.riIdentRec.riRecord.inspStatus = "W";
                    }

                    this.domain.recordIsEdited = false;  // Hide save/cancel buttons
                    this.domain.originalCriteriaGridData = [];  // Clear criteria data
                    this.domain.RICriteriaListData = [];

                    // Notify components that the record has changed
                    this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');

                });
        }

        // Unlock the record
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        }

        // Notify UI that changes are canceled
        this.domain.dispatchEvent('CANCEL_RECEIVING_INSPECTION_CHANGES');
    }

    cancelSerialModal() {
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    }

    openRiNcHistoryModal() {
        this.domain.findFormLoaded.rinchistorymodal = true;
        setTimeout(() => {
            this.domain.riNcHistoryModal.loadComponent().then(element => {
                element.openRiNcHistoryModal(true);
            })
        }, 0);
    }

    integrateInventory(): Promise<void> {
        // Case 1: No prompt needed → resolve immediately
        if (this.domain.riSetup.promptToAssociateInventory !== 'T' || this.domain.integrationPromptShown) {
            return Promise.resolve();
        }

        // Case 2: Need to show modal → return a promise that resolves later
        return new Promise((resolve, reject) => {
            this.domain.riInventoryMasterModal.loadComponent()
                .then(element => {

                    // Store resolver so modal can resolve this promise later
                    this.resolveInventoryPromise = resolve;

                    // Open modal asynchronously
                    setTimeout(() => element.openRIInventoryMasterModal());

                    // Mark the prompt as shown
                    this.domain.integrationPromptShown = true;
                })
                .catch(error => {
                    reject(error);  // Prevent never-ending promise
                });
        });
    }


    validateAndGroupInventories(selectedRows) {
        const self = this;
        let sortedInventories = [];

        if (!objectIsEmpty(selectedRows)) {
            sortedInventories = selectedRows.sort((item1, item2) => {
                if (item1.lotCode < item2.lotCode) {
                    return -1;
                } else {
                    return 1;
                }
            });
        }

        const transactList = self.domain.riIdentRec.transactList;
        const groupedInventories = [];

        let qtySnError = false;
        let lessInventoryWarning = false;

        transactList.forEach(transact => {
            let currentTransact = transact;
            const firstIndex = lodash.findIndex(sortedInventories, [ 'lotCode', transact.lotCode ]);
            const lastIndex = lodash.findLastIndex(sortedInventories, [ 'lotCode', transact.lotCode ]);
            const inventoriesToTake = lastIndex - firstIndex + 1;
            if (transact.qtySn < inventoriesToTake) {
                qtySnError = true;
            }
            if (transact.qtySn > inventoriesToTake) {
                lessInventoryWarning = true;
            }
            currentTransact.shelfLifeExpire = dateToFrmtDateDetailed(currentTransact.shelfLifeExpire);
            const currentInventoryList = firstIndex === -1 ? [] : sortedInventories.splice(firstIndex, inventoriesToTake)
                .map(inventory => inventory.inventoryItemNumber);
            groupedInventories.push({ "transact": currentTransact, "inventoryList": currentInventoryList });
        });

        // const invalidRows = selectedRows
        //     ? selectedRows.filter(inventory => inventory.shelfLifeExpirationDate !== moment(self.domain.currentSelectedRI.shelfLifeExpire).format('MM/DD/YYYY'))
        //     : [];

        return new Promise((resolve, reject) => {
            if (qtySnError) {
                this.tipSharedService.messageDialogBoxService.show(this.lang().MORE_INVENTORY_RECORDS_SELECTED, this.enums.MESSAGE_DIALOG_BOX.OK);
            // } else if (invalidRows.length > 0) {
            //     self.invalidInventories = invalidRows;
            //     self.invalidInventoryGridConfig = new GridController().getGridDefaultConfig();
            //     angular.element('#riinvalidinventories').modal('show');
            } else if (lessInventoryWarning) {
                self.tipSharedService.messageDialogBoxService.show(this.lang().SELECTED_INVENTORIES_LESS_THAN_RECEIVER_QUANTITY, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve(groupedInventories);
                        }
                        else if (response === this.enums.MESSAGE_DIALOG_BOX.NO){
                            resolve(false);
                        }
                    });
            } else {
                resolve(groupedInventories);
            }
        });
    }

    riInventoryMasterClickOk(selectedRows) {
        const self = this;
         if (!selectedRows || (selectedRows && selectedRows.length === 0)) {
             self.hideRiInventoryMasterModal();
             return self.resolveInventoryPromise();
         }
        self.validateAndGroupInventories(selectedRows)
            .then((groupedInventories:RiTransactWithInventoriesDTO[])  => {
                if(!groupedInventories){
                    self.hideRiInventoryMasterModal();
                    this.resolveInventoryPromise = false;
                }
                const params: UpdateAssociatedInventoriesRequestDTO = {
                    "transactList": groupedInventories,
                    "businessUnit": self.userData.businessUnit,
                    "inspectedBy":  self.domain.currentSelectedRI.inspBy
                };
                self.receivingInspectionService.updateAssociatedInventories(params).subscribe(data=> {
                    //For fetching updated RI transacts
                    let paramsForRefetchingRiIdent: any = {};
                    paramsForRefetchingRiIdent.risn = self.domain.currentSelectedRI.risn;
                    paramsForRefetchingRiIdent.businessUnit = self.userData.businessUnit;
                    self.receivingInspectionService.getRIIdent(paramsForRefetchingRiIdent).subscribe(data => {
                        if (data.message) {
                            self.warningMessage = self.getVariMessage(data.message);
                            //angular.element('#warningMessRiIdent').modal('show');
                            this.tipShardService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            self.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(data.transactList);
                        }

                        self.resolveInventoryPromise();
                        self.hideRiInventoryMasterModal();
                    });
                });
            });
    }

    riInventoryMasterClickCancel() {
        this.resolveInventoryPromise();
        this.hideRiInventoryMasterModal();
    }

    hideRiInventoryMasterModal() {
        this.domain.riInventoryMasterModal.loadComponent().then(element => {
            element.closeRIInventoryMasterModal();
        })
    }

    RIInitiationClickCancel() {
        this.unlockRecord(this.domain.currentSelectedRI.risn);
        if(this.domain.isInitiationCanceled) {
            this.domain.dispatchEvent('CANCEL_RECEIVING_INSPECTION_CHANGES');
            this.domain.isInitiationCanceled = false;
        }
        this.hideRiInitiationModal();
    }

    RIInitiationClickOK(e?:any) {
        // Make sure read-only state is correctly set after any changes
        if (this.domain.modifiedRiIdentRec.riRecord.inspStatus === "S") {
            // Keep fields editable after successful save
            this.domain.setIsScreenReadOnly(false);
            this.domain.setRecordIsEdited(false);
        }

        this.riAssocaitedSubTierSuppliersCLickOk().then(() => {
            setTimeout(() => {
                this.doInitiation();
            }, 300);
        });
    }

    selectSI(): Promise<void> {
        if (this.domain.riSetup.activateSrcInsp !== 'T') {
            this.selectedSIRecord = null;
            this.autoFillWithSelectedSI = false;
            return Promise.resolve();
        }

        // Modal case
        return this.domain.riSelectSIModal.loadComponent().then(element => {
            return new Promise(resolve => {
                this.selectSIDeferResolve = resolve;
                element.openRiSelectSIModal();
            });
        });
    }


    resetSelectedSIRecord() {
        this.selectedSIRecord = null;
        this.autoFillWithSelectedSI = false;
    }

    doInitiation(checkForAutomation: boolean = true): void {
        this.domain.suffixFocusId = 'Initiation';
        this.skipUsingSourceInspection = false;
        this.skipUsingCertifiedSupPart = false;
        this.sourceInspectionUsed = null;
        let serialList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        serialList.forEach(item => {
            item.dateTransact = dateToFrmtDateDetailed(item.dateTransact);
            item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
        });

        let params: RICriteriaRequestDTO = {
            ...this.domain.initiationData,
            "serialList":               serialList,
            "initialize":               this.domain.isInitiationCompleting ? false : true,
            "businessUnit":             this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "risn":                     this.domain.modifiedRiIdentRec.riRecord.risn,
            "userAcceptedWarnings":     this.domain.modifiedRiIdentRec.userAcceptedWarnings,
            "riSubTierAssociations":    this.riSubTierAssociationsToSave,
            "checkForAutomation":       checkForAutomation,
            "selectedSourceInspection": this.selectedSIRecord ? this.selectedSIRecord.risn : null,
            "reinspect":                this.domain.modifiedRiIdentRec.riRecord.reinspect,
            "partGroup":                this.domain.modifiedRiIdentRec.riRecord?.partGroup,
            "commRefNum":               this.domain.modifiedRiIdentRec.riRecord?.commRefNum,
            "overwriteRiData":          true
        };
        this.saveFunction = this.RIInitiationClickOK;
        this.receivingInspectionService.getRiCriteriaList(params).subscribe(data => {
            if (data.message) {
                if (data.message == 'RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART') {
                    this.tipShardService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.doInitiation(false);
                        } else {
                            this.skipUsingCertifiedSupPart = true;
                            this.doSkipLot({}, false);
                        }
                    });
                } else if (data.message == 'MATCHING_SOURCE_INSPECTION_FOUND') {
                    let sourceInspection = (this.selectedSIRecord && this.selectedSIRecord.receiverNum) ? this.selectedSIRecord.receiverNum : data.sourceInspection;
                    let message = this.getVariMessage(data.message);
                    message = message.replace("%1%", sourceInspection);
                    this.tipShardService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.doInitiation(false);
                        } else {
                            this.skipUsingSourceInspection = true;
                            this.sourceInspectionUsed = sourceInspection;
                            this.doSkipLot({}, false);
                        }
                    });
                } else {
                    this.performNextStep = this.doInitiation;
                    this.domain.performNextStepParams = [ checkForAutomation ];
                    setTimeout(() => {
                        this.handleValidationErrors(data.message);
                    }, 0);
                }
            } else {
                this.performTasksAfterInitiation();
            }
        });
    }

    performTasksAfterInitiation(isFromSkipLot = false): void {
        this.hideRiInitiationModal();

        // For any inspection with status "S", keep fields editable
        if (this.domain.modifiedRiIdentRec.riRecord.inspStatus === "S") {
            this.domain.setIsScreenReadOnly(false);  // Make fields editable
            this.domain.setRecordIsEdited(false);
        }

        let promise = Promise.resolve();
        if (this.autoFillWithSelectedSI && this.selectedSIRecord) {
            promise = this.populateRiCriteriaFromSI();
        }
        if (this.selectedSIRecord) {
            promise = promise.then(() => this.updateSiRecord());
        }
        promise.then(() => {
            this.clearRecordChanged();
            this.unlockRecord(this.domain.currentSelectedRI.risn);
            this.domain.clearIdentificationTab();
            this.domain.clearRiInitiateFlags();
            //reset SI so future records dont match.
            this.resetSelectedSIRecord();
            if (this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "S") {
                // For Source Inspection records, only dispatch edit event if record status isn't "S"
                // Records with status "S" should remain in non-edit mode after RiNcHistory modal closes
                if(!this.tipSharedService.stateInfoService.getCurrentState().includes("receivinginspectionidentification")) {
                    this.domain.setIdentificationToEditMode = this.domain.modifiedRiIdentRec.riRecord.inspStatus !== "S";
                    this.navigate(['/app/receivinginspection/receivinginspectionidentification']);
                }
                else if(this.domain.modifiedRiIdentRec.riRecord.inspStatus !== "S") {
                    // Only put into edit mode if it's not status "S"
                    this.domain.dispatchEvent("EDIT_RECEIVING_INSPECTION_IDENTIFICATION");
                }
            } else {
                this.domain.dispatchEvent('SAVE_RECEIVING_INSPECTION_CHANGES');
                if (isFromSkipLot && this.tipSharedService.stateInfoService.getCurrentState().includes("receivinginspectionidentification")) {
                    this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
                } else {
                    setTimeout(() => {
                        this.redirectAfterInitiation();
                    }, 100)
                }
            }
        });
    }

    redirectAfterInitiation() {
        if(!this.domain.requireRiInspection || this.domain.requireRiInspection !== 'T') {
            if(this.isTraceControlled()) {
                this.navigateWithReload('/app/receivinginspection/traceableresult', { 'reload': true });
            } else {
                this.navigateWithReload('/app/receivinginspection/nontraceableresult', { 'reload': true });
            }
        } else {
            this.navigateWithReload('/app/receivinginspection/receivinginspectioncriteria', {});
        }
    }

    populateRiCriteriaFromSI() {
        let params = {
            "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
        };
        return firstValueFrom(this.receivingInspectionService.getRiCriteriaList(params)).then(result => result).then(data => {
            let params1 = {
                "businessUnit": this.userData.businessUnit,
                "risn":         this.selectedSIRecord.risn
            };
            // We are reloading this as there appears to be issues with the output of getRiCriteriaList() on initiation.
            return firstValueFrom(this.receivingInspectionService.getRiCriteriaList(params1)).then(result => result).then(data1 => {
                let criteria = data.riCriteriaRecords;
                let siCriteria = new Map();
                for (let row of data1.riCriteriaRecords) {
                    siCriteria.set(`${row.critCode}:${row.critRev}`, { "passQty": row.passQty, "failQty": row.failQty, 'attribute': row.attribute, 'measure': row.measure, 'defectCode': row.defectCode, 'serialNum': row.serialNum });
                }
                for (let row of criteria) {
                    let key = `${row.critCode}:${row.critRev}`;
                    if (siCriteria.has(key)) {
                        let qtys = siCriteria.get(key);
                        row.passQty = row.sampleSize < qtys.passQty ? row.sampleSize : qtys.passQty;
                        row.failQty = row.sampleSize < qtys.failQty ? row.sampleSize : qtys.failQty;
                        row.attribute = qtys.attribute;
                        row.operationStatus = "SOURCE";
                        // 2482386 - Added Measure and Defect Code Any other additions will require detailed requirments
                        row.measure = qtys.measure;
                        row.defectCode = qtys.defectCode;
                        row.serialNum = qtys.serialNum
                    }
                }
                return this.saveRiCriteria(criteria);
            });
        });
    }

    updateSiRecord() {
        let params = {
            "businessUnit":   this.selectedSIRecord.businessUnit,
            "risn":           this.selectedSIRecord.risn,
            "totalQtyChange": this.domain.modifiedRiIdentRec.riRecord.lotQty
        };
        return firstValueFrom(this.receivingInspectionService.updateSiRecordTotalQty(params)).then(result => result).then(data => {
            if (data.message) {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveRiCriteria(rowData) {
        let deferred =  $.Deferred();
        if (!rowData || rowData.length == 0) {
            deferred.resolve([]);
            return deferred;
        }
        let saveInspectionRowRequestDTO: any = {
            "risn":                 this.domain.modifiedRiIdentRec.riRecord.risn,
            "businessUnit":         this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": [],
            "disableValidation":    true,
            "inspOrigin":           this.domain.modifiedRiIdentRec.riRecord.inspOrigin
        };
        let saveChecks = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                rowData[i].isNewCriteriaRow = false;
                rowData[i].isNewMeasurement = false;
                rowData[i].isTextRevised = false;
                rowData[i].isBlankInstRevised = false;
                rowData[i].isSuppressedCriteriaClearing = false;
            }
        }
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;
                saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, rowData[i]));
            }
        }

        firstValueFrom(this.receivingInspectionService.riSaveRiCriteriaList(saveInspectionRowRequestDTO)).then(result => result).then(data => {
            deferred.resolve(true);
        });
        return deferred.promise;
    }

    doSkipLot(params, useCashedParam = true): Promise<any> {
        return new Promise((resolve, reject) => {
            let params_: RiSkipLotRequestDTO = {
                ...this.domain.initiationData
            };

            if (!useCashedParam) {
                params.risn = this.domain.modifiedRiIdentRec.riRecord.risn;
                params.businessUnit = this.domain.modifiedRiIdentRec.riRecord.businessUnit;
                params.transactList = this.domain.modifiedRiIdentRec.transactList;
                params.userAcceptedAllWarnings = false;
                params_ = lodash.merge({}, params_, params);
            } else {
                params_ = this.domain.skipLotParamsCashed;
                params_.userAcceptedAllWarnings = this.domain.savedDataConfirmMsgs.length == 0;
                params_ = lodash.merge({}, params_, params);
            }

            params_.skipUsingSourceInspection = this.skipUsingSourceInspection;
            params_.skipUsingCertifiedSupPart = this.skipUsingCertifiedSupPart;
            params_.sourceInspectionUsed = this.sourceInspectionUsed;

            if (this.domain.modifiedRiIdentRec?.userAcceptedWarnings?.length > 0) {
                params_.userAcceptedWarnings = this.domain.modifiedRiIdentRec.userAcceptedWarnings;
            }

            this.domain.skipLotParamsCashed = params_;

            this.receivingInspectionService.skipRiInspect(params_).subscribe(result => {
                let data = result;

                //  If validation message → Reject
                if (data.message) {
                    this.performNextStep = this.doSkipLot;
                    if (this.domain.isInitiationCompleting) {
                        this.perFormNextStepOnSkipLotCancel = this.performTasksAfterInitiation;
                    }
                    this.handleValidationErrors(data.message);
                    reject(data.message);
                    return;
                }


                this.domain.riSkipLotModal.loadComponent().then((element)=> {
                    element.updateDmWhereUsedList();
                    element.hideModal();
                });

                this.hideRiInitiationModal();
                this.domain.clearRiInitiateFlags();

                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                this.domain.recordIsEdited = false;
                if (this.tipShardService.stateInfoService.stateInfo.currentState == "/app/receivinginspection/receivinginspectionidentification") {
                    this.navigate(['/app/receivinginspection/receivinginspectionidentification'], {});
                }

                this.unlockRecord(this.domain.currentSelectedRI.risn);

                resolve(data);
            });
    });
}


    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            if (this.domain.modifiedRiIdentRec.userAcceptedWarnings) {
                this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
            }
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
    //angular.element('#riconfirmmodal').modal('hide');
        this.doFocus();
    }

    // Preview Criteria

    openPreviewCriteriaModal() {
        ($(this.previewCriteriaModal().nativeElement) as any).modal('show');
        this.previewCriteriaFields = lodash.cloneDeep(this.domain.modifiedRiIdentRec.riRecord);
    }

    clearPreviewCriteriaFields() {
        this.previewCriteriaFields = {};
    }

    handlePreviewCriteria() {

        let params: RICriteriaRequestDTO = lodash.cloneDeep(this.previewCriteriaFields);
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;

        if (this.previewCriteriaFields.partNumber) {
            this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', this.previewCriteriaFields.partNumber);
        }
        let promise = Promise.resolve();
        params = lodash.cloneDeep(this.previewCriteriaFields);
        // Set initialize=true when it's not just a preview but actual initiation
        if (this.domain.isInitiationStarted) {
            if (this.domain.modifiedRiIdentRec.riRecord.inspOrigin == "R") {
                promise = this.selectSI().then(() => {
                    return this.processAfterSelectingSI();
                });
            }

            params.initialize = true;
            // Always enable auto status change (since riSetup doesn't have this flag yet)
            params.autoChangeStatusToStarted = true;

            // When initializing, we also need to include the serialList from modifiedRiIdentRec
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.transactList) {
                params.serialList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);

                // Format dates properly for the server
                params.serialList.forEach(item => {
                    if (item.dateTransact) {
                        item.dateTransact = dateToFrmtDateDetailed(item.dateTransact);
                    }
                    if (item.shelfLifeExpire) {
                        item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
                    }
                });
            }

        } else {
            params.preview = true;
        }

        params.overwriteRiData = true;

        promise.then(()=> {
            this.receivingInspectionService.getRiCriteriaList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipShardService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
                        if(res.OK){
                            this.warningClickOk();
                        }
                    });
                } else {
                    // Update the record status if returned from server (when auto-changed to "S")
                    if (data.riRecord && this.domain.isInitiationStarted) {
                        // Update status in both records
                        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                            this.domain.modifiedRiIdentRec.riRecord.inspStatus = data.riRecord.inspStatus;
                            if (data.riRecord.dateInsp) {
                                this.domain.modifiedRiIdentRec.riRecord.dateInsp = data.riRecord.dateInsp;
                            }
                            if (data.riRecord.startedBy) {
                                this.domain.modifiedRiIdentRec.riRecord.startedBy = data.riRecord.startedBy;
                            }
                        }
                        // Also update riIdentRec so cached data stays consistent with initiation values.
                        // Without this, RIResultController.loadData() overwrites modifiedRiIdentRec from the
                        // stale riIdentRec cache (where dateInsp is still null), erasing the value just set above.
                        if (this.domain.riIdentRec && this.domain.riIdentRec.riRecord) {
                            this.domain.riIdentRec.riRecord.inspStatus = data.riRecord.inspStatus;
                            if (data.riRecord.dateInsp) {
                                this.domain.riIdentRec.riRecord.dateInsp = data.riRecord.dateInsp;
                            }
                            if (data.riRecord.startedBy) {
                                this.domain.riIdentRec.riRecord.startedBy = data.riRecord.startedBy;
                            }
                        }
                        if (this.domain.currentSelectedRI) {
                            this.domain.currentSelectedRI.inspStatus = data.riRecord.inspStatus;
                            if (data.riRecord.dateInsp) {
                                this.domain.currentSelectedRI.dateInsp = data.riRecord.dateInsp;
                            }
                            if (data.riRecord.startedBy) {
                                this.domain.currentSelectedRI.startedBy = data.riRecord.startedBy;
                            }
                        }
                        // If status is now "S", update UI for editing
                    }

                    if (data.riRecord?.inspStatus === "S" && this.domain.isInitiationStarted) {
                        this.domain.setIsScreenReadOnly(false);
                        this.domain.setFlagChange(true); // Show save/cancel buttons
                        this.domain.isPendingInitialization = true; // Track initialization state across tab navigation

                        // Immediately notify identification component to update field readonly status
                        this.domain.dispatchEvent('REFRESH_UI_FIELD_STATES');

                        // Also force change detection to update button states immediately
                        setTimeout(() => {
                            // This ensures that the UI updates are reflected immediately
                            this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
                        }, 0);
                    }

                    if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                        this.domain.previewCriteria = !this.domain.isInitiationStarted ? true: this.domain.previewCriteria;
                        this.domain.setPreviewCriteriaLoaded(this.domain.previewCriteria);
                        this.domain.originalCriteriaGridData = data.riCriteriaRecords;
                        this.domain.RICriteriaListData = lodash.cloneDeep(data.riCriteriaRecords);
                        if (this.tipSharedService.stateInfoService.getCurrentState() == "app.receivinginspection.receivinginspectioncriteria") {
                            this.domain.dispatchEvent('RELOAD_PREVIEW_CRITERIA_TAB');
                        } else if(!this.domain.isInitiationStarted) {
                            this.navigate(['/app/receivinginspection/receivinginspectioncriteria'], {});
                        }
                    } else {
                        this.warningMessage = this.lang().NO_CRIT_FOUND;
                        this.tipShardService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
                        if(res.OK){
                            this.warningClickOk();
                        }
                    });
                    }
                }
            });
        }).catch(error => {
            this.domain.isInitiationCompleting = false;
        });
    }

    // Modify key Data
    showModifyKeyData() {
        this.lockRiRecord(this.domain.currentSelectedRI.risn).then(data => {
            if (this.domain.lockedSn == this.domain.currentSelectedRI.risn && !this.domain.lockedByOther) {
                this.keyDataGridData = [];
                this.keyDataModified = false;
                this.keyDataModifiedRow = null;
                this.keyDataSavedRow = null;
                this.domain.currentSelectedKeyData = {};
                this.domain.currentSelectedKeyDataIndex = 0;
                let params = {
                    "risn":         this.domain.currentSelectedRI.risn,
                    "businessUnit": this.userData.businessUnit
                };
                this.receivingInspectionService.getRIIdent(params).subscribe(data => {
                    if (data.message) {
                        this.tipShardService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.keyDataOriginalData = data.transactList ? data.transactList : [];
                        this.loadKeyDataGrid();
                    }
                });
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.tipShardService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadKeyDataGrid() {
        let self = this;
        let data = this.keyDataOriginalData;
        this.domain.keyDataCurrentData.set(lodash.cloneDeep(data));
        this.keyDataModified = false;
        this.keyDataGridData = data;
        // this.keyDataMapSource = new DevExpress.data.DataSource({
        //     "store":    self.keyDataGridData.slice(),
        //     "paginate": false
        // });
        this.keyDataGridConfig = this.getKeyDataGridConfig();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        //angular.element('#modifyKeyDataModal').modal('show');
        ($(this.modifyKeyDataModal().nativeElement) as any).modal('show');
    }

    modifyKeyDataCancel() {
        this.isModifyKeyDataOkClicked = false;
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    }

    createMapOfCorrespondingOldByNewSn() {
        let correspondingOldSnBySn = [];
        this.keyDataOriginalData.forEach(oldRow => {
            this.domain.keyDataCurrentData().forEach(newRow => {
                if (oldRow.riTransactPk == newRow.riTransactPk && oldRow.beginningSn != newRow.beginningSn) {
                    correspondingOldSnBySn.push({ "oldSerialNum": oldRow.beginningSn ? oldRow.beginningSn : "", "newSerialNum": newRow.beginningSn ? newRow.beginningSn : ""});
                }
            });
        });
        return correspondingOldSnBySn;
    }

    modifyKeyDataClickOk() {
        let fromHost = false;
        for (let row of this.domain.keyDataCurrentData()) {
            if (row.fromHost) {
                fromHost = true;
            }
        }
        if (fromHost) {
            this.warningMessage = this.lang().FROM_HOST_WARNING;
            this.tipShardService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.tipShardService.messageDialogBoxService.show(this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.saveKeyDataToDb();
                        hideModal(this.modifyKeyDataModal().nativeElement);
                    });
                } else {
                    this.unlockRecord(this.domain.currentSelectedRI.risn);
                }
            });
        } else {
            this.tipShardService.messageDialogBoxService.show(this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.saveKeyDataToDb();
                hideModal(this.modifyKeyDataModal().nativeElement);
            });
        }
    }

    getKeyDataGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.receivingInspectionService.getModifyKeyDataColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            this.keyDataGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedKeyData.bind(this),
                forceSelection: true
            });

            this.keyDataGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedKeyData.bind(this)
            });

        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedKeyData = e.data;
                this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.keyDataModified = true;
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.row) {
                this.domain.currentSelectedKeyData = e.row.data;
                this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };
        return gridConfig;
    }

    changeSelectedKeyData() {
        let dataGrid = this.keyDataGridComponent().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedKeyData], false);
    }

    allowKeyDataFirst() {
        return this.domain.currentSelectedKeyDataIndex != 0 && this.domain.currentKeyDataResults.length;
    }

    allowKeyDataPrev() {
        return this.domain.currentSelectedKeyDataIndex != 0 && this.domain.currentKeyDataResults.length;
    }

    allowKeyDataNext() {
        return this.domain.currentSelectedKeyDataIndex != this.domain.currentKeyDataResults.length - 1 && this.domain.currentKeyDataResults.length;
    }

    allowKeyDataLast() {
        return this.domain.currentSelectedKeyDataIndex != this.domain.currentKeyDataResults.length - 1 && this.domain.currentKeyDataResults.length;
    }

    canSaveKeyData() {
        return this.keyDataModified;
    }

    canCancelKeyData() {
        return this.keyDataModified;
    }

    firstKeyData() {
        this.domain.currentSelectedKeyDataIndex = 0;
        this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    prevKeyData() {
        this.domain.currentSelectedKeyDataIndex--;
        this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    nextKeyData() {
        this.domain.currentSelectedKeyDataIndex++;
        this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    lastKeyData() {
        this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.length - 1;
        this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    cancelKeyDataChanges() {
        if (this.canCancelKeyData()) {
            this.domain.currentSelectedKeyData = {};
            this.domain.currentSelectedKeyDataIndex = 0;
            this.loadKeyDataGrid();
        }
    }

    saveKeyDataToDb() {
        this.saveKeyDataToDbFunction = this.saveKeyDataToDb;
        this.isModifyKeyDataOkClicked = true;
        let params: RITransactListRequestDTO = {
            "risn":                         this.domain.currentSelectedRI.risn,
            "businessUnit":                 this.userData.businessUnit,
            "transactList":                 this.domain.keyDataCurrentData(),
            "serialOnly":                   false,
            "userAcceptedWarnings":         this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
            "riModifyKeyDataUpdateDTOList": this.createMapOfCorrespondingOldByNewSn()
        };
        this.receivingInspectionService.saveRITransactList(params).subscribe(data => {
            if ( data.message ) {
                this.handleTransactListValidation(data.message);
            } else {
                this.keyDataOriginalData = data.transactList;
                this.isModifyKeyDataOkClicked = false;
                this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
            }
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        });
    }

    // find forms

    openPartNumberFindForm() {
        this.domain.findFormLoaded.tippartnumberfindform = true;
    setTimeout(() => {
        this.domain.partNumberFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
        }, 0);
    }
    partNumberFindFormGridClickOK(data) {
        this.previewCriteriaFields.partNumber = data[0].partNumber;
    }

    openPartGroupFindForm() {
        this.domain.findFormLoaded.tippartgroupfindform = true;
    setTimeout(() => {
        this.domain.partGroupFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
        }, 0);
    }
    partGroupFindFormGridClickOK(data) {
        this.previewCriteriaFields.partGroup = data[0].partGroup;
    }

    openCommodityFindForm() {
        this.domain.findFormLoaded.tipcommodityfindform = true;
    setTimeout(() => {
        this.domain.commodityFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
        }, 0);
    }
    commodityFindFormGridClickOK(data) {
        this.previewCriteriaFields.commRefNum = data[0].commRefNum;
    }

    openSupplierFindForm() {
        this.domain.findFormLoaded.tipsupplierfindform = true;
    setTimeout(() => {
            this.domain.supplierFindForm.loadComponent().then((element)=>{
                element.showFindForm();
        });
        }, 0);
    }
    supplierFindFormGridClickOK(data) {
        this.previewCriteriaFields.supplier = data[0].supplierNumber;
        this.previewCriteriaFields.siteCode = data[0].siteCode;
    }
    validateSupplierAndGetSiteCodes() {

    }

    openManufacturerFindForm() {
        this.domain.findFormLoaded.tipmanufacturerfindform = true;
    setTimeout(() => {
            this.fromKeyData = false;
            this.domain.manufacturerFindForm.loadComponent().then((element)=>{
                element.showFindForm(false);
        });
        }, 0);
    }
    manufacturerFindFormGridClickOK(data) {
        if (this.fromKeyData == true) {
            this.domain.currentSelectedKeyData.manufacturer = data[0].manufacturer;
            this.domain.currentSelectedKeyData.manufacturerDesc = data[0].manufacturerDesc;

        } else {
            this.previewCriteriaFields.manufacturer = data[0].manufacturer;
        }
    }

    openCustomerFindForm() {
        this.domain.findFormLoaded.tipcustomerfindform = true;
    setTimeout(() => {
        this.domain.customerFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
        }, 0);
    }
    customerFindFormGridClickOK(data) {
        this.previewCriteriaFields.customerNumber = data[0].customer;
    }

    openWarehouseFindForm() {
        this.domain.findFormLoaded.tipwarehousefindform = true;
    setTimeout(() => {
        this.domain.warehouseFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
        }, 0);
    }
    warehouseFindFormGridClickOK(data) {
        this.previewCriteriaFields.warehouse = data[0].warehouse;
    }

    openPartFamilyFindForm() {
        this.domain.findFormLoaded.tippartfamilyfindform = true;
    setTimeout(() => {
            this.domain.partFamilyFindForm.loadComponent().then((element)=>{
                    element.showFindForm();
            });
        }, 0);
    }
    partFamilyFindFormGridClickOK(data) {
        this.previewCriteriaFields.partFamily = data[0].partFamily;
    }

    openKeyDataManufacturerFindForm(index) {
        let data = this.domain.keyDataCurrentData()[index];
        this.fromKeyData = true;
        this.domain.currentSelectedKeyData = data;
        this.domain.currentSelectedKeyDataIndex = index;
        this.changeSelectedKeyData();
        this.domain.findFormLoaded.tipmanufacturerfindform = true;
    setTimeout(() => {
            // openManufacturerFindForm(this);
            // angular.element('#manufacturerQuery').modal('show');
            this.domain.manufacturerFindForm.loadComponent().then((element)=>{
                element.showFindForm();
        });
        }, 0);
    }


    // Purchasing Details

    canViewPurchasingDetails() {
        return this.domain.currentSelectedRI && this.getInspStatus() && this.getInspStatus() != 'W' && this.domain.riSetup.activatePurchDetail != 'D';
    }

    openPurchasingDetail() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.receivingInspectionService.riGetPurchasingDetail(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList.set(data.clauseList ? data.clauseList : []);
                this.riPoLineItem = data.riPoLineItem;
                this.purchasingDetailsConfig = this.getPurchasingDetailGridConfig();
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            // angular.element('#purchasingDetails').modal('show');
            ($(this.purchasingDetails().nativeElement) as any).modal('show');
                this.loadPoLineNotes();
                this.loadPoHeaderNotes();
                if (this.clauseList()[0]) {
                    this.loadClauseIdNotes(this.clauseList()[0]);
                } else {
                    this.loadClauseIdNotes(null);
                }
            }
        });

        this.disableAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
    }

    getPurchasingDetailGridConfig() {
        let gridConfig =GridComponent.getGridDefaultConfig(this.RIPurchasingDetailsGridContainer);
        gridConfig.columns = this.receivingInspectionService.getPurchasingDetailsColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.onContentReady = (e) => {
            let dataGrid = e.component.instance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadClauseIdNotes(e.data);
            }
        };
        gridConfig.height = 200;
        return gridConfig;
    }

    loadClauseIdNotes(clause) {
        if (clause) {
            this.getMemoText(clause.clauseMtsn).then(data => {
            setTimeout(() => {
                    this.clauseIdNotesText = data;
                }, 0);
            }).catch(err => {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.clauseIdNotesText = '';
            });
            this.clauseAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        clause.businessUnit,
                "attachmentGrp":       clause.attachmentGrp,
                "viewingDoc":          false
            };
        } else {
            this.clauseIdNotesText = '';
            this.clauseAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.userData.businessUnit,
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
        }
        this.setupAttachBars(this.clauseAttachSettings);
    }

    loadPoLineNotes() {
        if (this.riPoLineItem) {
            this.getMemoText(this.riPoLineItem.purchNotesMtsn).then(data => {
            setTimeout(() => {
                    this.poLineText = data;
                }, 0);
            }).catch(err => {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.poLineText = '';
            });
            this.poLineAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.riPoLineItem.businessUnit,
                "attachmentGrp":       this.riPoLineItem.attachmentGrp,
                "viewingDoc":          false
            };
        } else {
            this.poLineText = '';
            this.poLineAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.userData.businessUnit,
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
        }
        this.setupAttachBars(this.poLineAttachSettings);
    }

    loadPoHeaderNotes() {
        if (this.riPoLineItem) {
            this.getMemoText(this.riPoLineItem.purchHeaderNotesMtsn).then(data => {
            setTimeout(() => {
                    this.poLineHeaderText = data;
                }, 0);
            }).catch(err => {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.poLineHeaderText = '';
            });
        } else {
            this.poLineHeaderText = '';
        }
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.lang()[data.message] ? this.lang()[data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    // Reverse Function

    canReverse() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && this.domain.riPwAdmin.alwInspReverse == 'T' && this.domain.currentSelectedRI
                    && this.domain.currentSelectedRI.risn && this.getInspStatus() != 'W' && !this.domain.readOnlyRiRecord;
    }

    clickReverseButton() {
        if (this.getInspStatus() == 'C') {
            this.documentReversalWarning.set(this.getVariMessage('REVERSE_STARTED_WARN'));
            this.showReversalCommentModalAndReverseInspection();
        } else if (this.getInspStatus() == 'S') {
            let hasModifiedRiRecord = this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord ? true : false;
            let record = hasModifiedRiRecord ? this.domain.modifiedRiIdentRec.riRecord : this.domain.currentSelectedRI;
            if (record.qtyOpen != record.lotQty) {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage('REVERSE_WAITING_ERR'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.documentReversalWarning.set(this.getVariMessage('REVERSE_WAITING_WARN'));
                this.showReversalCommentModalAndReverseInspection();
            }
        }
    }

    reverseInspection(reversalComment?: string) {
        let params: RIIdentificationRequestDTO = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit,
            "reversalComment": reversalComment
        };
        this.receivingInspectionService.riReverseRiRecord(params).subscribe(data => {
            if (data.message) {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // BUGFIX: Invalidate riIdentRec cache after reversal completes
                // This forces components to fetch fresh data from server on next reload
                // Fixes issue where header and tabs don't reflect reversed status
                this.domain.riIdentRecCacheInvalidated = true;

                this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
            }
        });
    }

    openSourceCreateModal() {
        // Force component unload/reload to ensure fresh state
        this.sourceCreateModal.unloadComponent();
        this.domain.findFormLoaded.tipsourcecreate = false;

        // Allow DOM to update before reloading
        setTimeout(() => {
            this.domain.findFormLoaded.tipsourcecreate = true;

            // Additional timeout to ensure component initialization completes
            setTimeout(() => {
                this.sourceCreateModal.loadComponent().then(element => {
                    element.openSourceCreateModal();
                });
            }, 50);
        }, 0);
    }

    closeSourceCreateModal() {
        // Properly cleanup the source create modal component
        this.sourceCreateModal.unloadComponent();
        this.domain.findFormLoaded.tipsourcecreate = false;
    }

    siCreateCallback(siData: SiCreateResponseDTO): void {
        // Properly cleanup the source create modal after SI creation
        this.closeSourceCreateModal();
        this.domain.currentSelectedRI = siData;

        if (objectIsEmpty(this.domain.lastQuery)) {
            // Set up open query for "Waiting Source Inspection"
            this.domain.queryCheckBoxData.waitingSourceInspection = true;
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
            this.domain.queryCheckBoxData.startedSourceInspection = false;
            this.domain.queryCheckBoxData.completedSourceInspection = false;

            // Create query parameters for "Waiting Source Inspection"
            this.domain.lastQuery = {
                waitingSourceInspection: true,
                waitingInspection: false,
                startedInspection: false,
                completedInspection: false,
                startedSourceInspection: false,
                completedSourceInspection: false,
                queryType: 'RI',
                conditions: "{}",
                businessUnit: this.userData.businessUnit
            };
        }

        this.navigateWithReload(this.navigationService.getCurrentState().name, {});
    }

    getEditorConfigClauseNote() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.clauseIdNotesHtmlEditorComponent(), editorConfig);
    }

    getEditorConfigLineNotes() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.poLineTextHtmlEditorComponent(), editorConfig);
    }

    getEditorConfigHeaderNotes() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.poLineHeaderTextHtmlEditorComponent(), editorConfig);
    }

    openReportModal() {
        this.processReport = {
            'reportOption':               'selectedCurRi',
            'measurements':               'printWithCriteria',
            'includeDetailedMeasurement': true,
            'includeInspectionCriteria':  true,
            'includePurchasingDetail':    false,
            'includeToolNumbersList':     true,
            'includeImageOnHeader':       true,
            'printRelatedAttachments':    false,
            'printBarcodeForEachSN':      false,
            'showSqlQueryOnReport':       false,
            'printOnlyCriteria':          false
        };
        this.setPrintOnlyCriteriaState();
        ($(this.riProcessReportModal().nativeElement) as any).modal('show');
    }

    showRiAuditTrails(): void {
        if (!this.domain.currentSelectedRI?.risn) {
            this.tipSharedService.messageDialogBoxService.show('Please select a Receiving Inspection record to view audit trail.', this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let customDataParams: AuditTrailCustomDataParams = {
            moduleFk: this.domain.modifiedRiIdentRec?.riRecord?.riTypeFk,
            moduleRev: this.domain.modifiedRiIdentRec?.riRecord?.riTypeRev,
            moduleSn: this.domain.currentSelectedRI?.risn,
            filterConditions: (elementData: any, selectedAuditRecord: any) => {
                return true;
            }
        }
        this.auditTrailComponent.loadComponent().then(element => {
            element.showAuditTrail("RI", this.domain.currentSelectedRI.risn, this.userData.businessUnit, customDataParams);
        });
    }

    async downloadReport() {
        if (await this.validateReportRequestData()) {
            const reportParams = await this.prepParamsForReport();
            if (reportParams.risnList && reportParams.risnList.length > 0) {
                const listContainer = (reportParams.reportOption != "listOfAllRi") ? "risnList" : null;
                this.tipDownloadFileComponent().downloadFileFromServer({method: 'POST', name: 'ri/getRiReport', fields: reportParams, listContainer: listContainer});
            }
        }
    }

    async loadListForRiReportDownload(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.lastQuery = params;
        if (params) {
            if(!isNullOrUndefined(downloadReport) && downloadReport) {
                params.exportingData = true;
            } else {
                params.exportingData = false;
            }
            params.requireTotalCount = true;

            return firstValueFrom(this.receivingInspectionListService.queryRIList(params)).then((response)=>{
                if(response){
                    if (response.message && response.messageType != "INFO") {
                        this.tipShardService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    } else {
                        if (response.message) {
                            this.tipShardService.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        if (downloadReport) {
                            this.domain.riListForDownload = response.riRecords ?? [];
                        }
                        return Promise.resolve({
                            "data": response.riRecords ?? [],
                            "totalCount": response.totalCount
                        });
                    }
                }
            });
        }
    }

    async prepParamsForReport(): Promise<any> {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (params.reportOption == "selectedCurRi") {
            params.risnList = [];
            params.risnList.push(this.domain.currentSelectedRI.risn);
        }
        return params;
    }

    async validateReportRequestData(): Promise<boolean> {
        const reportOption = this.processReport.reportOption;
        const isPrintCurrentRecord = reportOption == "selectedCurRi";
        const isPrintSelectedRecords = reportOption == "selectedRi";
        const isPrintAllRecords =
            reportOption == "allRiInCurQuery" ||
            reportOption == "listOfAllRi";
        const noCurrentRecord = !this.domain.currentSelectedRI?.risn;
        const selectedRows = this.domain.getAllSelectedListRows();
        const noSelectedRows = !selectedRows?.length;
        const noGridData = !this.domain.gridStateInfo?.totalCount;

        if ((noCurrentRecord && isPrintCurrentRecord) || (noSelectedRows && isPrintSelectedRecords)) {
            this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (noGridData && isPrintAllRecords) {
            this.showMessageBox('NO_DATA_TO_PRINT', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if(isPrintCurrentRecord){
            return true;
        }

        await this.loadListForRiReportDownload(this.domain.lastQuery, undefined, true);
        if (isPrintSelectedRecords) {
            this.domain.riListForDownload = this.domain.getAllSelectedListRows().filter(row =>
                this.domain.riListForDownload.some(ch => ch[this.domain.getKeyName()] == row[this.domain.getKeyName()]));
            if (!this.domain.riListForDownload?.length) {
                this.showMessageBox('RECORD_SELECTION_REQUIRED_TO_PRINT_REPORT', this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }

        this.processReport.risnList = [...new Set(this.domain.riListForDownload.map(ri => ri.risn))];


        return true;
    }

    async emailReport() {
        const reportParams = await this.prepParamsForReport();
        const listContainer = (reportParams.reportOption != "listOfAllRi") ? "risnList" : null;
        this.domain.tipEmailReportComponent.openEmailReport({emailClass: "ReceivingInspectionRecordRequestDTO", emailParams: reportParams, listContainer: listContainer});
    }

    showReversalCommentModalAndReverseInspection() {
        this.documentReversalCommentModel = "";
        this.documentReversalAskComments.set(this.domain.riSetup && this.domain.riSetup.promptUserForComInpRev === 'T');
        showModal('#riDocumentReversalMess');
    }

    showEditClosedCommentModal() {
        this.documentEditClosedCommentModel = "";
        showModal('#riDocumentEditClosedMess');
    }

    isReversalCommentValid() {
        return this.documentReversalCommentModel && this.documentReversalCommentModel.replace(/(<([^>]+)>)/ig, '').trim();
    }

    documentReversalClickOk() {
        let reversalComment = this.documentReversalCommentModel;
        if (this.domain.riSetup && this.domain.riSetup.promptUserForComInpRev === 'T') {
            if (this.domain.riSetup.forceReversalComment === 'T' && !this.isReversalCommentValid()) {
                this.tipSharedService.messageDialogBoxService.show("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.documentReversalCommentsContainer().instance.focus();
                    });
                return;
            } else {
                hideModal('#riDocumentReversalMess');
            }
        } else {
            hideModal('#riDocumentReversalMess');
        }
        if(!this.isReversalCommentValid()) {
            reversalComment = "";
        }
        this.reverseInspection(reversalComment);
    }

    documentEditClosedClickOk() {
        if(this.isEditClosedCommentValid()) {
            this.domain.editClosedComment = this.documentEditClosedCommentModel;
            hideModal('#riDocumentEditClosedMess');
            this.saveChanges();
        }
    }

    isEditClosedCommentValid() {
        return this.documentEditClosedCommentModel && this.documentEditClosedCommentModel.replace(/(<([^>]+)>)/ig, '').trim();
    }

    documentReversalClickRestore() {
        this.documentReversalCommentModel = "";
    }

    documentEditClosedClickRestore() {
        this.documentEditClosedCommentModel = "";
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer(), editorConfig);
    }

    setEditorConfigDocEdit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentEditClosedCommentsContainer(), editorConfig);
    }

    onKeyDataValueChanged(e: ValueChangedEvent, options: any) {
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }

    checkUOMForDeltekInterface() {
        return this.deltekUnitOfMeasure==true && this.domain.modifiedRiIdentRec?.riRecord?.hostMrpType == 'DELTEK';
    }

    getHeaderUOM() {
        let uomValue = this.checkUOMForDeltekInterface() ? this.domain.modifiedRiIdentRec?.riRecord?.inventoryUom
            : this.domain.modifiedRiIdentRec?.riRecord?.purchasingUom;
        return uomValue ? uomValue : this.domain.modifiedRiIdentRec?.riRecord?.unitOfMeasure;
    }

    canClickDone(): boolean {
        return Boolean(this.domain.stateToReturn);
    }

    onDoneClick() {
        if (this.domain.stateToReturn) {
            this.navigate([this.domain.stateToReturn], {"sessionSn": this.domain.sessionSn});
            this.domain.stateToReturn = null;
            this.domain.sessionSn = null;
        }
    }

    initiateButtonClicked(): void {
        if(this.domain.currentSelectedRI.inspRequired === "T") {
            this.validateSupplierThenInitiate(true);
        } else {
            this.openInspectionNotRequiredWarningModal();
        }
    }

    openInspectionNotRequiredWarningModal() {
        this.inspectionRequiredModalWarning = this.getVariMessage('INITIATE_RI_WITHOUT_REQUIRING_INSPECTION').replace('%1%', this.domain.currentSelectedRI.receiverNum);
        showModal("#initiateWithoutInspRequired");
    }

    closeInspectionNotRequiredWarningModal() {
        hideModal("#initiateWithoutInspRequired");
    }

    startInitiationProcess(inspReq: boolean = false): void {
        this.closeInspectionNotRequiredWarningModal();
        this.validateSupplierThenInitiate(inspReq);
    }

    validateSupplierThenInitiate(inspReq: boolean = true): void {
        this.domain.riInitiationModal.loadComponent().then((element) => {
            return element.validateSupplierOnInitiateAttempt();
        }).then(isValid => {
            if (isValid) {
                this.domain.requireRiInspection = inspReq ? "T" : "F";
                if (this.domain.riSetup?.dispRiNcBthHst != 'N') {
                    this.openRiNcHistoryModal();
                } else {
                    this.isInitiatingRI = true;
                    this.openInitiationModal();
                }
            }
            // If not valid, user already saw error message, just don't open "Set Inspection Parameters" modal
        }).catch(error => {
            $log.error('Supplier status validation failed:', error);
        });
    }

    riSelectSIClickOk(siRecord) {
        this.selectedSIRecord = siRecord;
        if (siRecord) {
            if (this.domain.riSetup.autofillRcvrCrit == 'M') {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage('AUTOFILL_RI_CRITERIA_WITH_SI_CRITERIA'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    this.autoFillWithSelectedSI = choice == this.enums.MESSAGE_DIALOG_BOX.YES;
                });
            } else if (this.domain.riSetup.autofillRcvrCrit == 'A') {
                this.autoFillWithSelectedSI = true;
            } else {
                this.autoFillWithSelectedSI = false;
            }
            if (this.autoFillWithSelectedSI) {
                this.validateSiAndReceiverCombination();
            } else {
                this.selectSIDeferResolve();
            }
        } else {
            this.autoFillWithSelectedSI = false;
            this.selectSIDeferResolve();
        }
    }

    validateSiAndReceiverCombination() {
        let params: RIIdentificationRequestDTO = {};
        params.risn = this.selectedSIRecord.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionService.getRIIdent(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.tipShardService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.validMatchingSiWithReceiver = false;
                this.selectSIDeferResolve();
            } else {
                this.validatingMatchingSiRecord(data.transactList).then((result) => {
                    if (result.isValid) {
                        this.validMatchingSiWithReceiver = true;
                        this.selectSIDeferResolve();
                    } else {
                        this.validMatchingSiWithReceiver = false;
                        this.selectSIDeferResolve();
                    }
                }).catch(() => {
                    this.validMatchingSiWithReceiver = false;
                    this.selectSIDeferResolve();
                });
            }
        });
    }

    validatingMatchingSiRecord(siRecTransactList): Promise<{isValid: boolean}> {
        return new Promise<{isValid: boolean}>((resolve, reject) => {
            // Check serial numbers first
            let serialWarningMessage = this.compareSerialsNumbersWithMatchingSi(siRecTransactList);
            if (!isNullOrEmpty(serialWarningMessage)) {
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(serialWarningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve({isValid: false});
                });
                return;
            }

            // Check traceability
            let traceabilityWarningMessage = this.compareTraceabilityWithMatchingSi(siRecTransactList);
            if (isNullOrEmpty(traceabilityWarningMessage)) {
                resolve({isValid: true});
                return;
            }

            // Handle traceability mismatch based on invokeTraceControl
            const invokeTraceControl = lodash.get(this.domain, 'riSetup.invokeTraceControl', 'N');

            if (invokeTraceControl.toUpperCase() == 'N') {
                // No validation required
                resolve({isValid: true});
            } else if (invokeTraceControl.toUpperCase() == 'M') {
                // Show warning with YES/NO - warn and continue if YES
                const warningMessage = "THE_RECEIVER_TRACEABILITY_DOES_NOT_MATCH_WITH_LINKED_SI_TRACEABILITY_WARN";
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        resolve({isValid: true}); // Continue with other tasks
                    } else {
                        resolve({isValid: false}); // Stop here
                    }
                });
            } else if (invokeTraceControl.toUpperCase() == 'P') {
                // Show error and stop - prevent action
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(traceabilityWarningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve({isValid: false}); // Stop here, no other action
                });
            } else {
                // Default behavior - show error and stop
                this.tipShardService.messageDialogBoxService.show(this.getVariMessage(traceabilityWarningMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve({isValid: false});
                });
            }
        });
    }

    compareSerialsNumbersWithMatchingSi(siRecTransactList) {
        let siSerials = siRecTransactList.map( siTrans => {
            if (!isNullOrEmpty(siTrans.beginningSn)) {
                return siTrans.beginningSn;
            }
        });

        let receiverTransactList = lodash.get(this.domain, 'modifiedRiIdentRec.transactList', []);

        let receiverSerials = receiverTransactList.map( receiverSerial => {
            if (!isNullOrEmpty(receiverSerial.beginningSn)) {
                return receiverSerial.beginningSn;
            }
        });

        if (siSerials.length == 0 || receiverSerials.length == 0) {
            return "SI_CANNOT_BE_LINKED_WITH_RI_WITHOUT_SERIALS";
        }

        return receiverSerials.every( serial => {
            return siSerials.includes(serial);
        } ) ? "" : "THE_RECEIVER_SERIALS_DOES_NOT_MATCH_WITH_LINKED_SI_SERIAL" ;
    }

    compareTraceabilityWithMatchingSi(siRecTransactList) {
        let receiverTransactList = lodash.get(this.domain, 'modifiedRiIdentRec.transactList', []);
        if (receiverTransactList.length == 0 || siRecTransactList.length == 0) {
            return "";
        }
        return receiverTransactList.every((receiverTrans) => {
            return siRecTransactList.some( (siRecTrans) => {
                return this.isMatchingTraceableRec(receiverTrans, siRecTrans);
            });
        }) ? "" : "THE_RECEIVER_TRACEABILITY_DOES_NOT_MATCH_WITH_LINKED_SI_TRACEABILITY";
    }

    isMatchingTraceableRec(receiverTrans, siRecordTrans) {
        return receiverTrans.beginningSn == siRecordTrans.beginningSn
                && receiverTrans.traceCode == siRecordTrans.traceCode
                && receiverTrans.heatCode == siRecordTrans.heatCode
                && receiverTrans.lotCode == siRecordTrans.lotCode
                && receiverTrans.dateCode == siRecordTrans.dateCode;
    }

    riSelectSIClickCancel() {
        this.selectedSIRecord = null;
        this.autoFillWithSelectedSI = false;
        this.selectSIDeferResolve();
    }

    processAfterSelectingSI(): Promise<void> {
        if (this.validMatchingSiWithReceiver) {
            return this.integrateInventory();
        }
        this.validMatchingSiWithReceiver = true;
        return Promise.reject();
    }


    startInitiation(): void {
        this.domain.isInitiationCompleting = this.domain.isInitiationStarted;
        this.domain.riInitiationModal.loadComponent().then((element)=>{
            element.validateInspectionAndIdentificationParameters("Identification");
        });
    }

    completeInitiation(): void {
        this.domain.riInitiationModal.loadComponent().then((element)=>{
            element.saveInitializationData();
        });
    }

    updateIdentificationTabFields(): void {
        const keys: string[] = ["partRevision", "manufacturer", "factoryCode", "location",
            "supplier", "siteCode", "iitype", "reinspect", "programCode", "wdsProject", "faiIncomplete", "partGroup"];
        keys.forEach(key => {
            // Only copy if initiationData has a non-null value (preserve manually entered values)
            if (this.domain.initiationData[key] != null) {
                this.domain.modifiedRiIdentRec.riRecord[key] = this.domain.initiationData[key];
            }
        });
    }

    updateIdentificationTabFieldsAndHideModal(): void{
        this.updateIdentificationTabFields();
        this.hideRiInitiationModal();
    }
}


