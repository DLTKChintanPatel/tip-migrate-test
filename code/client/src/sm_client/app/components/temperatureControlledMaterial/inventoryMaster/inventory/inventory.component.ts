'use strict';
import lodash from 'lodash';
import moment from 'moment';
import {
    AfterViewInit, Component, OnDestroy, OnInit, ViewChild,
    ChangeDetectionStrategy, signal, viewChild
} from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryMasterCommonController, TcmInventoryRecordType } from "../inventoryMasterCommon.controller";
import { InventoryService } from "./inventory.service";
import { InventoryMasterDomain } from "../inventoryMaster.domain";
import { InventoryMasterService } from "../inventoryMaster.service";
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateYyyyMmDd, dateToFrmtLocalDateTime, frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FindFormPoListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormPoListRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { FindFormReceiverRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormReceiverRequestDTO.model';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { FindFormAssetNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import { TcmInventory } from 'src/sm_client/app/common/dataservice/domain/tcmInventory.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TCMInventoryPartDataDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryPartDataDTO.model';
import { TCMInventorySaveOrUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventorySaveOrUpdateResponseDTO.model';
import { StockRoomValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/stockRoomValidationRequestDTO.model';
import { TCMInventoryPoValidationDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryPoValidationDTO.model';
import { GtToolNumRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolNumRequestDTO.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtAssetToStockRoomDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TCMTransactionUpdateLocationCodeDTO } from 'src/sm_client/app/common/dataservice/dto/tCMTransactionUpdateLocationCodeDTO.model';
import { FindFormLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLocationCodeRequestDTO.model';
import { TCMInventorySaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { PartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

interface TcmInventoryExtenedType extends TcmInventory {
    siteCode?: string;
}

@Component({
    selector: 'inventory',
    templateUrl: './inventory.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        TipDownloadFileComponent,
        TipDateFieldModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        FormsModule,
        PoNumberFindFormComponent,
        TipInfoDrilldownComponent,
        AssetNumberFindFormComponent,
        ReceiverFindFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class InventoryComponent extends InventoryMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    memoEdited = signal<boolean>(false);
    memoText = signal<string>('');
    poNumChanged = signal<boolean>(false);
    receiverNumberList: RiRecord[];
    gtLocationList: GtLocationResponseDTO[];
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    storageLocMRUValues: string[];
    initContainerQtyFromModal: number;
    prevInitialContainerQty: number;
    inventoryMasterAttachSettings: TipAttachmentSettings;
    prevMemoText: string;
    inventoryList: TcmInventoryExtenedType[];
    locationList: string[];
    locationCodeEdited = signal<boolean>(false);
    previousLocation: string;
    shelfLifeCalcDateType: string;
    reasonForAdjustmentText = signal<string | null>(null);
    adjustmentQty = signal<number | null>(null);
    newRemainingContainerQty = signal<number | null>(null);
    updateRemQtyFromAdjustModal = signal<boolean>(false);
	isCommentModified = signal<boolean>(false);

    // TFS 2635208: gates the Mechanical Life Warning Minutes & Shelf Life Warning Days fields.
    showTcmLifeWarningFields = false;

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(e: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(e);
    }

    receiverFindForm = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormInit(e: ReceiverFindFormComponent) {
        this.receiverFindForm.componentSetter(e);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    inventoryTabMemoEditorComponent = viewChild<DxHtmlEditorComponent>('inventoryTabMemoEditor');
    inventoryMasterAttachmentComponent = viewChild<TipAttachmentBarComponent>("inventoryMasterAttach");
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);

    constructor(private inventoryService: InventoryService, public domain: InventoryMasterDomain,
        public inventoryMasterService: InventoryMasterService, public tipSharedService: TipSharedService, router: Router,
        private featureFlagService: FeatureFlagService) {
        super('inventory', inventoryMasterService, domain, tipSharedService, router);

        this.showTcmLifeWarningFields = this.featureFlagService.isEnabled(FeatureFlagKeys.TCM_INV_MASTER_LIFE_WARNING_FIELDS);

        this.memoEdited.set(false);
        this.memoText.set('');
        this.poNumChanged.set(false);
        this.gtLocationList = [];
        this.shelfLifeCalcDateType = 'N/A';
        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList('partNumberMRU');
        this.workOrderMRUValues = this.tipSharedService.angularDataService.getMRUList("workOrderMRU");
        this.storageLocMRUValues = this.tipSharedService.angularDataService.getMRUList("storageLocMRU");
    }

    ngOnInit(): void {
        super.onInit();
        if (this.domain.newRecord() && !this.domain.copyRecordWIP()) {
            this.record.set({});
            this.updateRecordField('containerOpened', 'F');
            this.memoText.set('');
            this.memoEdited.set(false);
            this.domain.partNumberOnly.set(false);
            this.updateRecordField('poReleaseNum', "");
            this.updateRecordField('receivedBy', this.userData.loginId);
            this.updateRecordField('inventoryStatus', this.domain.defaultForNewStatus);
            this.updateRecordField('requalificationPerformed', 0);
            this.updateRecordField('revision', 1);
            this.updateRecordField('revisedBy', this.userData.loginId);
            this.updateRecordField('dateRevised', null);
            this.updateRecordField('mslLevel', '1');
            const dateOfInventory = new Date();
            dateOfInventory.setSeconds(0, 0);
            this.updateRecordField('dateOfInventory', dateOfInventory);
            this.updateRecordField('stockRoomLocation', lodash.get(self, "domain.imSetup.stockRoomLocation", null));
            this.gtLocationList = lodash.cloneDeep(this.domain.gtLocationList);
            this.initContainerQtyFromModal = 1;
            this.prevInitialContainerQty = 0;
            this.updateShelfLifeCalcDateType();
            showModal('#initContainerQtyModal');
        } else if (this.domain.newRecord() && this.domain.copyRecordWIP()) {
            this.generateCopyRecord();
        } else {
            this.loadRecord(lodash.cloneDeep(this.domain.currentSelectedIM()));
            this.updateShelfLifeCalcDateType();
            this.findStorageLocationOnBlur();
            this.formatForUi(this.record());
            this.getMemo();

            this.updateQRImage(this.domain.currentSelectedIM());
            this.domain.partNumberOnly.set(this.isPartNumberOnly());
        }
            this.locationList = [];
            this.locationCodeEdited.set(false);
        this.loadGtLocationList();
        this.loadSideData();
        this.getLocationCodesList();

        this.subscribeToEventQueueService(this.domain, "INVENTORY_MASTER_RECORD_CHANGED", () => {
            if (this.domain.recordEdited && this.domain.newRecord() && !this.domain.copyRecordWIP()) {
                this.initContainerQtyFromModal = 1;
                this.prevInitialContainerQty = 0;
                showModal('#initContainerQtyModal');
            } else {
                this.handleInventoryRecordChange();
                this.findStorageLocationOnBlur();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_CHANGES', () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'COMMENT_UPDATED', () => {
            this.memoText.set(this.domain.changeStatusComment());
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.onAfterViewInit();
        this.setAttachmentConfig();
        this.getEditorConfig();
    }

    isPartNumberOnly() {
        const record = this.record();
        if (!record.workOrder && !record.receiverNumber && !record.poNumber && record.partNumber) {
            return true;
        }
        return false;
    }

    loadSideData() {
        this.getPartNumberInfo();
        const record = this.record();
        if (record) {
            this.getSupplierName(record.supplier);
        }
    }

    handleInventoryRecordChange() {
        this.domain.suppressDataChanged = true;
        this.poNumChanged.set(false);
        if (this.domain.newRecord() && !this.domain.copyRecordWIP()) {
            this.domain.partNumberOnly.set(false);
            this.record.set({});
            this.updateRecordField('containerOpened', 'F');
            this.memoText.set('');
            this.memoEdited.set(false);
            this.updateRecordField('poReleaseNum', "");
            this.updateRecordField('receivedBy', this.userData.loginId);
            this.updateRecordField('requalificationPerformed', 0);
            this.updateRecordField('lifeLimitDays', 0);
            this.updateRecordField('revision', 1);
            this.updateRecordField('revisedBy', this.userData.loginId);
            this.updateRecordField('inventoryStatus', this.domain.defaultForNewStatus);
            this.inventoryMasterAttachSettings.attachmentGrp = 0;
            this.updateRecordField('dateRevised', null);
            const dateOfInventory = new Date();
            dateOfInventory.setSeconds(0, 0);
            this.updateRecordField('dateOfInventory', dateOfInventory);
            this.updateRecordField('stockRoomLocation', this.domain.imSetup().stockRoomLocation);
            this.gtLocationList = lodash.cloneDeep(this.domain.gtLocationList);
            this.updateRecordField('initialContainerQty', this.initContainerQtyFromModal);
            this.updateRecordField('remainingContainerQty', this.initContainerQtyFromModal);
            this.updateShelfLifeCalcDateType();
        } else if (this.domain.newRecord() && this.domain.copyRecordWIP()) {
            this.generateCopyRecord().then(()=>{
                this.updateRecordField('container', this.domain.copyRecordGenerateList()[0].container);
                if (this.domain.numberOfCopies() > 1) {
                    this.saveData();
                }
            });
        } else {
            this.loadRecord(lodash.cloneDeep(this.domain.currentSelectedIM()));
            this.updateShelfLifeCalcDateType();
            this.formatForUi(this.record());
            this.getMemo();
            if (this.inventoryMasterAttachSettings) {
                this.inventoryMasterAttachSettings.attachmentGrp = this.record().attachmentGrp;
            }
            this.loadSideData();
            this.updateQRImage(this.domain.currentSelectedIM());
            this.domain.partNumberOnly.set(this.isPartNumberOnly());
            this.findStorageLocationOnBlur();
        }
        this.setAttachmentConfig();
        setTimeout(() => { this.domain.suppressDataChanged = false; }, 0);
    }

    disableField() {
        return !this.domain.newRecord() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly();
    }

    disableFieldAdvanced() {
        return !this.domain.newRecord() || this.domain.pwAdmin().limitChangeInventoryStatusOnly === 'T' || this.domain.isScreenReadOnly() || this.domain.copyRecordWIP();
    }

    assetNumberRequired() {
        const record = this.record();
        return (this.domain.imSetup() && (this.domain.imSetup().reqToolNum === 'T' || this.domain.imSetup().toolNumValidate == 'V')) &&
        (!record || record.statusType != "OUT");
    }

    allowShelfAndStorageLifeExpirationDate() {
        return this.domain.pwAdmin().allowEntryShelflifeExpdate == 'T';
    }

    allowEditRemainingRoomMinsFields() {
        return this.domain.pwAdmin().allowEntryRemRoomMins == 'T';
    }

    getMemo() {
        this.memoEdited.set(false);
        const record = this.record();
        if (record.commentMtsn && record.commentMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      'A',
                "mtsn":         record.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryMasterService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        setTimeout(()=>{
                            this.memoText.set(data.memoHtml);
                        });
                        this.prevMemoText = data.memoHtml;
                    }
                });
        } else {
            this.memoText.set('');
        }
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    getAdditionalPartData(): Promise<void> {
        this.dataChanged();
        const record = this.record();
        const params: TCMInventoryPartDataDTO = {
            "partNumber":   record.partNumber,
            "businessUnit": this.userData.businessUnit,
            "supplier":     record.supplier
        };
        return firstValueFrom(this.inventoryService.getAdditionalPartData(params))
            .then(data => {
                this.record.update(r => ({
                    ...r,
                    partBuyer: data.partBuyer,
                    partPlanner: data.partPlanner,
                    partDesc: data.partDesc,
                    supplierName: data.supplierName,
                    shelfLife: data.shelfLife,
                    storageLifeDays: data.storageLifeDays,
                    msdsNumber: data.msdsNumber,
                    roomLifeMinutes: data.roomLifeMinutes,
                    handlingLifeMinutes: data.handlingLifeMinutes,
                    handlingLifeWarningMinutes: data.handlingLifeWarningMinutes,
                    lifeLimitDays: data.lifeLimitDays,
                    requalificationLimit: data.requalificationLimit,
                    shelfLifeWarningDays: data.shelfLifeWarningDays,
                    mslLevel: data.mslLevel ? data.mslLevel : '1',
                    requireManufactureDate: data.requireManufactureDate,
                    shelfLifeDaysWip: data.shelfLifeDaysWip,
                    roomLifeWarningMinutes: data.roomLifeWarningMinutes,
                    coolerLifeMinutes: data.coolerLifeMinutes,
                    coolerLifeWarningMinutes: data.coolerLifeWarningMinutes,
                    itemMasterUom: data.itemMasterUom,
                    shelfLifeCalcDateType: data.shelfLifeCalcDateType
                }));

                const updatedRecord = this.record();
                if (updatedRecord.shelfLifeWarningDays) {
                    this.updateRecordField('shelfLifeWarningHours', this.calculateShelfLifeWarningHours());
                }
                if (updatedRecord.shelfLife) {
                    const shelfLifeExpDate = new Date();
                    shelfLifeExpDate.setDate(shelfLifeExpDate.getDate() + updatedRecord.shelfLife);
                    this.updateRecordField('shelfLifeExpirationDate', shelfLifeExpDate);
                } else {
                    this.updateRecordField('shelfLifeExpirationDate', null);
                }
                if (updatedRecord.storageLifeDays > 0) {
                    const storageLifeExpDate = new Date();
                    storageLifeExpDate.setDate(storageLifeExpDate.getDate() + updatedRecord.storageLifeDays);
                    this.updateRecordField('storageLifeExpirationDate', storageLifeExpDate);
                } else {
                    this.updateRecordField('storageLifeExpirationDate', null);
                }
                if (updatedRecord.roomLifeMinutes) {
                    this.updateRecordField('remainingRoomMinutes', updatedRecord.roomLifeMinutes);
                } else {
                    this.updateRecordField('remainingRoomMinutes', null);
                }
                if (updatedRecord.handlingLifeMinutes) {
                    this.updateRecordField('remainingHandlingLifeMinutes', updatedRecord.handlingLifeMinutes);
                } else {
                    this.updateRecordField('remainingHandlingLifeMinutes', 0);
                }
                if (updatedRecord.lifeLimitDays) {
                    const lifeLimitExpDate = new Date();
                    if (updatedRecord.manufactureDate) {
                        lifeLimitExpDate.setDate(moment(updatedRecord.manufactureDate).toDate().getDate() + updatedRecord.lifeLimitDays);
                    } else {
                        lifeLimitExpDate.setDate(lifeLimitExpDate.getDate() + updatedRecord.lifeLimitDays);
                    }
                    this.updateRecordField('lifeLimitExpDate', lifeLimitExpDate);
                } else {
                    this.updateRecordField('lifeLimitExpDate', null);
                }

                this.updateShelfLifeCalcDateType(true);
                this.formatForUi(this.record());

            })
            .catch( error => {
                this.formatForUi(this.record());
                return Promise.resolve();
            });
    }

    initialContainerQtyChanged(updatedValue: number) {
        if (this.domain.newRecord()) {
            this.updateRecordField('remainingContainerQty', updatedValue);
        }
        this.dataChanged();
    }

    dataChanged() {
        if (this.domain.suppressDataChanged) {
            return;
        }
        this.domain.recordEdited = true;
    }

    clearWorkOrderFields() {
        if (!this.record().workOrder) {
            this.record.update(r => ({
                ...r,
                partNumber: null,
                partDesc: null,
                partBuyer: null,
                partPlanner: null,
                shelfLife: null,
                storageLifeDays: 0,
                shelfLifeDaysWip: null,
                roomLifeMinutes: null,
                handlingLifeMinutes: 0,
                handlingLifeWarningMinutes: 0,
                requalificationLimit: null,
                mslLevel: null,
                itemMasterUom: null,
                customerId: null,
                contract: null,
                project: null,
                priorityRating: null
            }));
        }
    }

    clearReveiverFields() {
        if (!this.record().receiverNumber) {
            this.record.update(r => ({
                ...r,
                partNumber: null,
                partDesc: null,
                partBuyer: null,
                partPlanner: null,
                shelfLife: null,
                storageLifeDays: 0,
                shelfLifeDaysWip: null,
                roomLifeMinutes: null,
                handlingLifeMinutes: 0,
                handlingLifeWarningMinutes: 0,
                requalificationLimit: null,
                mslLevel: null,
                purchasingUom: null,
                poNumber: null,
                poReleaseNum: null,
                poLine: null,
                customerId: null,
                contract: null,
                project: null,
                priorityRating: null,
                supplier: null,
                supplierName: null,
                siteCode: null
            }));
        }
    }

    clearPoNumberFields() {
        if (!this.record().poNumber) {
            this.record.update(r => ({
                ...r,
                partNumber: null,
                partDesc: null,
                partBuyer: null,
                partPlanner: null,
                shelfLife: null,
                storageLifeDays: 0,
                shelfLifeDaysWip: null,
                roomLifeMinutes: null,
                handlingLifeMinutes: 0,
                handlingLifeWarningMinutes: 0,
                requalificationLimit: null,
                mslLevel: null,
                itemMasterUom: null,
                poReleaseNum: null,
                poLine: null,
                customerId: null,
                contract: null,
                project: null,
                priorityRating: null,
                supplier: null,
                supplierName: null,
                siteCode: null
            }));
        }
    }

    clearPartNumberFields() {
        if (!this.record().partNumber) {
            this.record.update(r => ({
                ...r,
                partNumber: null,
                partDesc: null,
                partPlanner: null,
                partBuyer: null,
                shelfLife: null,
                storageLifeDays: 0,
                shelfLifeDaysWip: null,
                roomLifeMinutes: null,
                handlingLifeMinutes: 0,
                handlingLifeWarningMinutes: 0,
                requalificationLimit: null,
                mslLevel: null,
                itemMasterUom: null,
                poReleaseNum: null,
                poLine: null,
                customerId: null,
                contract: null,
                project: null,
                priorityRating: null,
                supplier: null,
                supplierName: null,
                siteCode: null
            }));
        }
    }

    setAttachmentConfig() {
        this.inventoryMasterAttachSettings = {
            'isViewOnly':          this.disableEditRecord(),
            'moduleType':          'TCM',
            'canInsertAttachment': true,
            'maxAttachmentSize':   1,
            'allowProprietary':    false,
            'canShowProprietary':  true,
            'businessUnit':        '',
            'attachmentGrp':       0,
            'viewingDoc':          false
        };
        this.inventoryMasterAttachSettings.attachmentGrp = this.record().attachmentGrp;
        this.setupAttachBars(this.inventoryMasterAttachSettings);
        this.domain.allAttachmentBarSettingsComponent = [ this.inventoryMasterAttachmentComponent() ];
    }

    disableEditRecord() {
        return (this.domain.pwAdmin().limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly() || !this.domain.currentSelectedIM() || (!this.domain.currentSelectedIM().inventoryItemNumber && !this.domain.newRecord()));
    }

    disableFldBasedOnCondition() {
        return (this.domain.pwAdmin().limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly() || !this.domain.currentSelectedIM() || this.domain.copyRecordWIP()  || (!this.domain.currentSelectedIM().inventoryItemNumber && !this.domain.newRecord()));
    }

    disableFldForStorageLocationAssetNumber(){
        const record = this.record();
        return (this.domain.pwAdmin().limitChangeInventoryStatusOnly == 'T'
            || this.domain.isScreenReadOnly()
            || !this.domain.currentSelectedIM()
            || this.domain.copyRecordWIP()
            || (!this.domain.currentSelectedIM().inventoryItemNumber && !this.domain.newRecord())
            || (record && record.statusType && record.statusType == 'OUT') );
    }

    disableFldBasedOnConditionForReceiver() {
        return (this.domain.pwAdmin().limitChangeInventoryStatusOnly == 'T' || this.domain.isScreenReadOnly() || !this.domain.currentSelectedIM() || this.record().tcmInventoryPk > 0 || this.domain.copyRecordWIP()  || (!this.domain.currentSelectedIM().inventoryItemNumber && !this.domain.newRecord()));
    }

    saveInventoryMasterAttachments(attachmentGrp: number) {
        this.updateRecordField('attachmentGrp', attachmentGrp);
        this.dataChanged();
    }

    memoEdit() {
        this.memoEdited.set(true);
        this.dataChanged();
    }

    // get appropriate Initial Container Quantity or Remaining Quantity when saving or updating an Inventory
    getInventoryParamsContainerQty(fieldName: string) {
        const record = this.record();
        let currentContainerQty = (fieldName == "initialContainerQty")
            ? record.initialContainerQty
            : record.remainingContainerQty;

        let containerQty = this.domain.numberOfCopies() > 1
            ? this.domain.copyRecordGenerateList()[0].initialContainerQty
            : currentContainerQty;

        return containerQty;
    }

    saveData(validationSuppress?: boolean, acceptedWarn?: boolean) {
        const record = this.record();
        let initConainerQtyValidation = this.validateInitContainerQty(record.initialContainerQty);
        if (initConainerQtyValidation.validation == false) {
            this.tipSharedService.messageDialogBoxService.show(initConainerQtyValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $("#initContainerQty").focus();
                }, 100);
            });
            return;
        }

        if (this.domain.newRecord() && record.workOrder) {
            this.tipSharedService.angularDataService.addMRUEntry('workOrderMRU', record.workOrder);
        }
        if (this.domain.newRecord() && record.partNumber) {
            this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', record.partNumber);
        }
        if (this.domain.newRecord() && record.toolNum) {
            this.tipSharedService.angularDataService.addMRUEntry('storageLocMRU', record.toolNum);
        }

        let params: TCMInventorySaveOrUpdateRequestDTO = {
            "inventory": {
                ...record,
                "inventoryItemNumber": this.domain.newRecord() ? record.lotCode + '/' + record.container : record.inventoryItemNumber,
                "rStatus":             this.domain.newRecord() ? 'A' : record.rStatus,
                "initialContainerQty": this.getInventoryParamsContainerQty("initialContainerQty"),
                "remainingContainerQty": this.getInventoryParamsContainerQty("remainingContainerQty"),
                "dateOfInventory": dateToFrmtDateDetailed(new Date(record.dateOfInventory)),
                "shelfLifeExpirationDate": dateToFrmtDate(record.shelfLifeExpirationDate),
                "poReleaseNum": record.poReleaseNum as number,
                "lifeLimitExpDate": dateToFrmtDate(record.lifeLimitExpDate),
                "manufactureDate": dateToFrmtDate(record.manufactureDate),
                "storageLifeExpirationDate": dateToFrmtDate(record.storageLifeExpirationDate),
            },
            "businessUnit":            this.userData.businessUnit,
            "commentUpdated":          this.isCommentModified() || this.domain.copyRecordWIP(),
            "commentText":             this.removeHeadAndBodyTagsFromHTML(this.memoText()),
            "isNew":                   this.domain.newRecord(),
            "validationSuppress":      validationSuppress ? true : false,
            "acceptedWarn":            acceptedWarn ? true : false,
            "numberOfCopies":          this.domain.numberOfCopies(),
            "copyInventoryRecordList": this.domain.copyRecordGenerateList(),
        };

        if (this.updateRemQtyFromAdjustModal()) {
            params.inventory.remainingContainerQty = this.newRemainingContainerQty();
            params.reasonForAdjustmentText = this.reasonForAdjustmentText();
        }

        this.queryCurrentReceiverNumber(receiverData => {
            if (this.domain.newRecord() && receiverData && receiverData.inspStatus.toUpperCase() == "C") {
                this.completedReceiverWarning();
            } else {
                this.formateBeforeSaving(params);

                this.validateBeforeSave(this.record()).then(validationData => {
                    if (validationData.data === true) {
                        this.validateStockRoomLocation().then(result => {
                            if (result) {
                                this.inventoryService.saveOrUpdateInventory(params).subscribe(data => {
                                    if (data.message === 'DUPLICATE_INVENTORY') {
                                        this.tipSharedService.messageDialogBoxService.show("DUPLICATE_INVENTORY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                                        this.clearRecordMultipleCopyChanges();
                                        $('#containerInput').focus();
                                    } else if (data.message === "THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED") {
                                        let userInfo = data.riLockedBy + (data.fname ? ", " + data.fname + " " + data.lname : "");
                                        let warningMessage = this.lang().THE_ASSOCIATED_RECIVER_IS_CURRENTLY_BEING_EDITED.replace("%1%", userInfo);
                                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                                                this.clearRecordMultipleCopyChanges();
                                                $('#receiverNumberFld').focus();
                                            }, 300);
                                        });
                                    } else if (data.message === "WARN_DAYS_PAST_MANUFACTURE_EXCEEDED") {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                                this.saveData(true, true);
                                            } else {
                                                this.clearRecordMultipleCopyChanges();
                                                $('#manufactureDate').focus();
                                            }
                                        });
                                    } else if (data.message === "RECEIVER_HAS_NO_REMAINING_OPEN_QTY_PLEASE_ENTER_ALLOCATED_LOT") {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                        this.clearRecordMultipleCopyChanges();
                                    } else if (data.messageType == 'ERROR' && data.message !== null) {
                                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                        this.clearRecordMultipleCopyChanges();
                                        $('#containerInput').focus();
                                    } else if (data.inventory) {
										data.inventoryList = [data.inventory];
                                        this.updateDataAfterInventorySaved(data);
                                    } else if (data.inventoryList && data.inventoryList.length > 1) {
                                        this.inventoryList = data.inventoryList.map(inventory => ({...inventory, siteCode: this.record().siteCode} as TcmInventoryExtenedType));
                                        if (this.domain.addCol.showLine.val) {
                                            this.domain.currentInventoryMasterListGridResults.update(results => [...results, ...this.inventoryList]);
                                            this.domain.inventoryMasterListGridData.update(data => [...data, ...this.inventoryList]);
                                        }

                                        data.inventory = this.inventoryList.slice(-1)[0];
                                        this.domain.numberOfCopies.set(1);

										this.updateDataAfterInventorySaved(data);
                                    }
                                });
                            }
                        });
                    } else {
                        if (validationData.warningMessage) {
                            this.tipSharedService.messageDialogBoxService.show(validationData.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $(validationData.focusElement).focus();
                                }, 100);
                            });
                        } else {
                            setTimeout(() => {
                                $(validationData.focusElement).focus();
                            }, 100);
                        }
                        this.clearRecordMultipleCopyChanges();
                    }
                });
            }
        });
    }

	updateDataAfterInventorySaved (data : TCMInventorySaveOrUpdateResponseDTO) {
		this.isCommentModified.set(false);
		this.updateDmWhereUsedList(data.inventoryList);

		const transactionSnList:number[] = data.inventoryList.map(obj => obj.transactionSn);
		if (this.locationCodeEdited() && transactionSnList) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('REPRINT_OUT_TIME_MATERIAL_LABEL_WITH_THE_UPDATED_LOCATION_CODE'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
				if(response == MESSAGE_DIALOG_BOX.YES) {
					this.printSheetList(transactionSnList);
				} else {
					return;
				}
			});
		}

		this.handleLastSavedInventory(data);
		this.domain.partNumberOnly.set(this.isPartNumberOnly());
		this.clearAndHideAdjustModalData();
	}

    clearRecordMultipleCopyChanges() {
        if (this.domain.numberOfCopies() != 1 && this.domain.copyRecordWIP()) {
            this.clearFlags();
            this.domain.numberOfCopies.set(1);
            this.handleInventoryRecordChange();
        }
    }

    handleLastSavedInventory(data: TCMInventorySaveOrUpdateResponseDTO) {
        data.inventory = Object.assign(this.record(), data.inventory);
        this.domain.currentSelectedIM.set(data.inventory);
        let index = this.domain.currentInventoryMasterListGridResults().findIndex(item => item.inventoryItemNumber == this.domain.currentSelectedIM().inventoryItemNumber);
        if (this.domain.addCol.showLine.val) {
            if (index != -1) {
                this.domain.currentInventoryMasterListGridResults.update(results => {
                    results[index] = this.domain.currentSelectedIM();
                    return results;
                });
            } else {
                this.domain.currentInventoryMasterListGridResults.update(results => [...results, this.domain.currentSelectedIM()]);
            }

            index = this.domain.inventoryMasterListGridData().findIndex(item => item.inventoryItemNumber == this.domain.currentSelectedIM().inventoryItemNumber);
            if (index != -1) {
                this.domain.inventoryMasterListGridData.update(data => {
                    data[index] = this.domain.currentSelectedIM();
                    return data;
                });
            } else {
                this.domain.inventoryMasterListGridData.update(data => [...data, this.domain.currentSelectedIM()]);
            }
        }
        this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults().findIndex(item => item.inventoryItemNumber == this.domain.currentSelectedIM().inventoryItemNumber);
        this.clearFlags();
        this.domain.allInventoryStatusList.forEach(row => {
            if (row.title == this.domain.currentSelectedIM().inventoryStatus) {
                this.domain.currentSelectedIM.update(im => {
                    im.statusType = row.status;
                    return im;
                });
            }
        });
        this.loadRecord(lodash.cloneDeep(this.domain.currentSelectedIM()));
        this.updateShelfLifeCalcDateType();
        this.formatForUi(this.record());
        this.updateQRImage(this.domain.currentSelectedIM());
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    showShelfWarningMessage() {
        const record = this.record();
        let expirationDate = moment(new Date(record.shelfLifeExpirationDate)).add(1, 'day');
        let recordDate = moment().startOf('hours');
        return  record.shelfLifeWarningDays && (expirationDate.diff(recordDate, 'days') <= record.shelfLifeWarningDays && expirationDate.diff(recordDate, 'hours') >= 0 );
    }

    calculateShelfLifeWarningHours() {
        const record = this.record();
        let expirationDate = moment(new Date(record.shelfLifeExpirationDate)).add(1, 'day');
        let recordDate = moment().startOf('hours');

        let diff = expirationDate.diff(recordDate, 'hours');
        return diff;
    }

    formatForUi(record) {
        const self = this;
        if (record.shelfLifeWarningDays) {
            record.shelfLifeWarningHours = this.calculateShelfLifeWarningHours();
        }

        if (typeof record.dateOfInventory) {
            record.dateOfInventory = dateToFrmtDateDetailed(record.dateOfInventory);
        }

        if (typeof record.dateRevised === 'string') {
            record.dateRevised = new Date(record.dateRevised);
        }

        if (typeof record.shelfLifeExpirationDate) {
            record.shelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(record.shelfLifeExpirationDate);
        }

        if (typeof record.storageLifeExpirationDate) {
            record.storageLifeExpirationDate = dateToFrmtDateYyyyMmDd(record.storageLifeExpirationDate);
        }

        if (typeof record.lifeLimitExpDate) {
            record.lifeLimitExpDate = dateToFrmtDateYyyyMmDd(record.lifeLimitExpDate);
        }

        if (typeof record.manufactureDate) {
            record.manufactureDate = dateToFrmtDateYyyyMmDd(record.manufactureDate);
        }
        if (typeof record.shelfLifeWipExpirationDate === 'string') {
            record.shelfLifeWipExpirationDate = new Date(record.shelfLifeWipExpirationDate);
        }

        if (typeof record.dateReceiverCompleted) {
            record.dateReceiverCompleted = dateToFrmtDateYyyyMmDd(record.dateReceiverCompleted);
        }

        if (typeof record.dateContainerOpened === 'string') {
            record.dateContainerOpened = new Date(record.dateContainerOpened);
        }

        self.domain.currentSelectedIM.update(im => {
            im.shelfLifeExpirationDate = record.shelfLifeExpirationDate;
            im.shelfLifeWipExpirationDate = record.shelfLifeWipExpirationDate;
            im.lifeLimitExpDate = record.lifeLimitExpDate;
            return im;
        });
    }

    testModel(date: any) {
        console.log(date);
    }

    validateStockRoomLocation() {
        const record = this.record();
        if (!record || !record.toolNum) {
            return new Promise<boolean>((resolve) => {
                resolve(true);
            });
        }
        let params: StockRoomValidationRequestDTO = {
            "toolNum":           record.toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': record.stockRoomLocation
        };
        return firstValueFrom(this.inventoryService.validateStockRoomLocation(params))
            .then(data => {
                if (data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("(%1%)", record.toolNum);
                    return  this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        $('#stockRoomLocation').focus();
                        return false;
                    });
                } else if (data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.getVariMessage(data.message);
                    return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            $('#stockRoomLocation').focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    validateBeforeSave(inventory: TcmInventoryRecordType) {
        return new Promise<any>((resolve, reject) => {
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(timeData => {
                let date = frmtDateToDateWithoutTime(timeData.currentDate);
                if (!inventory.lotCode) {
                    resolve({ "warningMessage": "ENTER_VALID_LOT_CODE", "data": false, "focusElement": '#lotCodeInput' });
                } else if (!inventory.container) {
                    resolve({ "warningMessage": "ENTER_VALID_CONTAINER", "data": false, "focusElement": '#containerInput' });
                } else if (!inventory.partNumber) {
                    let warningMessage = this.lang().ENTER_VALID_PART_NUMBER;
                    resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#partNumberField' });
                } else if ( (!inventory.workOrder && !inventory.receiverNumber) && (inventory.poLine === null || inventory.poReleaseNum === null)) {
                    resolve({ "warningMessage": "PO_VALIDATION_MESSAGE", "data": false, "focusElement": '#poNumberInput' });
                } else if (!inventory.partNumber) {
                    resolve({ "warningMessage": "ENTER_PART_NUMBER", "data": false, "focusElement": '#partNumberInput' });
                } else if (Number.isNaN(inventory.initialContainerQty)) {
                    if (inventory.initialContainerQty == null) {
                        resolve({ "warningMessage": "ENTER_INITIAL_CONTAINER_QTY", "data": false, "focusElement": '#initContainerQty' });
                    } else {
                        resolve({ "warningMessage": "INVALID_NUMERIC_FORMAT", "data": false, "focusElement": '#initContainerQty' });
                    }
                } else if (inventory.initialContainerQty < 0) {
                    let warngMessage = this.getVariMessage("INVALID_NUMERIC_RANGE_MIN").replace('%1%', "0");
                    resolve({ "warningMessage": warngMessage, "data": false, "focusElement": '#initContainerQty' });
                } else if (!inventory.toolNum) {
                    if (this.assetNumberRequired()) {
                        resolve({ "warningMessage": "TOOL_NUM_REQUIRED", "data": false, "focusElement": '#toolNumInput' });
                    } else {
                        resolve({ "data": true });
                    }
                } else if (inventory.requireManufactureDate == 'T' && !inventory.manufactureDate) {
                    resolve({ "warningMessage": "PLEASE_ENTER_MANUFACTURE_RECEIPT_SHIPPED_DATE", "data": false, "focusElement": '#manufactureDate' });
                } else if (inventory.manufactureDate && moment(inventory.manufactureDate).isAfter(date)) {
                    resolve({ "warningMessage": "MANUFACTURE_DATE_IN_FUTURE", "data": false, "focusElement": '#manufactureDate' });
                } else if (inventory.shelfLifeExpirationDate && inventory.shelfLifeExpirationDate < date) {
                    return this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_EXPIRATION_DATE_IN_PAST", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return this.continueValidateBeforeSave(inventory, resolve, reject);
                        } else {
                            resolve({ "data": false, "focusElement": '#shelfLifeExpirationDate' });
                        }
                    });
                } else if (!inventory.inventoryStatus) {
                    resolve({ "warningMessage": "ENTER_VALID_INVENTORY_STATUS", "data": false, "focusElement": '#inventoryStatusSelect' });
                } else {
                    return this.continueValidateBeforeSave(inventory, resolve, reject);
                }
            });
        });
    }

    continueValidateBeforeSave (inventory: TcmInventoryRecordType, resolve: any, reject: any) {
        if (!inventory.workOrder && !inventory.receiverNumber && !this.domain.partNumberOnly()) {
            const poValidationParam: TCMInventoryPoValidationDTO = {
                "poLine":     inventory.poLine,
                "releaseNum": inventory.poReleaseNum as number,
                "poNumber":   inventory.poNumber
            };

            firstValueFrom (this.inventoryService.validatePoData(poValidationParam))
                .then(data => {
                    if (data.validData === true) {
                        return firstValueFrom(this.inventoryService.toolNumLookUp({
                            "toolNum":      inventory.toolNum,
                            "businessUnit": this.userData.businessUnit
                        }));
                    } else {
                        let warningMessage = this.lang().PO_VALIDATION_MESSAGE;
                        resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#poNumberInput' });
                    }
                })
                .then(data => {
                    if (data.valid === false) {
                        if (this.domain.imSetup().toolNumValidate === 'V') {
                            let warningMessage = this.lang().ENTER_A_VALID_STORAGE_LOCATION;
                            resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                        } else if (this.domain.imSetup().toolNumValidate === 'O') {
                            resolve({ "data": true });
                        } else {
                            let warningMessage = this.lang().TOOL_NUM_INVALID_DO_YOU_WANT_TO_CONTINUE;
                            return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        resolve({ "data": true });
                                    } else {
                                        resolve({ "data": false, "focusElement": '#toolNumInput' });
                                    }
                                });
                        }
                    } else {
                        return this.warningOverdueFreezerOrCoolerCalibrations(inventory).then(res => {
                            if (res === true) {
                                resolve({ "data": true });
                            } else {
                                resolve({ "data": false, "focusElement": '#toolNumInput' });
                            }
                        });
                    }
                });
        } else {
            this.inventoryService.toolNumLookUp({
                "toolNum":      inventory.toolNum,
                "businessUnit": this.userData.businessUnit
            }).subscribe(data =>{
                if (data.valid === false) {
                    if (this.domain.imSetup().toolNumValidate === 'V') {
                        let warningMessage = this.lang().ENTER_A_VALID_STORAGE_LOCATION;
                        resolve({ "warningMessage": warningMessage, "data": false, "focusElement": '#toolNumInput' });
                    } else if (this.domain.imSetup().toolNumValidate === 'O') {
                        resolve({ "data": true });
                    } else {
                        let warningMessage = this.lang().TOOL_NUM_INVALID_DO_YOU_WANT_TO_CONTINUE;
                        return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    resolve({ "data": true });
                                } else {
                                    resolve({ "data": false, "focusElement": '#toolNumInput' });
                                }
                            });
                    }
                } else {
                    return this.warningOverdueFreezerOrCoolerCalibrations(inventory).then(res => {
                        if (res === true) {
                            resolve({ "data": true });
                        } else {
                            resolve({ "data": false, "focusElement": '#toolNumInput' });
                        }
                    });
                }
            });
        }
    }

    warningOverdueFreezerOrCoolerCalibrations(inventory: TcmInventoryRecordType) {
        let params: GtToolNumRequestDTO = {
            "toolNum":      inventory.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.inventoryService.tcmWarningOverdueFreezerOrCoolerCalibrations(params)).then(data => {
            if (data.message === "THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE") {
                let warningMessage = this.lang().THE_ASSET_NUMBER_ENTERED_IS_OVERDUE_FOR_CALIBRATION_AND_OR_PREVENTIVE_MAINTENANCE;
                return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else if (data.message) {
                return this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        return false;
                    }
                });
            } else if (data.valid === true) {
                return true;
            }
        });
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.domain.imSetup().gtype,
            "stockRoom": this.domain.imSetup().stockRoom,
            "readOnly":  false
        };
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false, gtData);
        });
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType) {
        let selectedRows = data.selectedRows;
        if (selectedRows && selectedRows[0].toolNum) {
            this.updateRecordField('toolNum', selectedRows[0].toolNum);
            this.dataChanged();
            this.updateRecordField('stockRoomLocation', null);
            this.filterStockRoomLocationDropDownList(selectedRows[0]);
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then(component => {
            component.showFindForm(this, false);
        });
    }

    poNumberFindFormGridClickOK(data: PoNumberFindFormEvent) {
        this.updateRecordField('poNumber', data[0].poNumber);
        this.updateRecordField('partNumber', data[0].partNumber);
        this.updateRecordField('siteCode', data[0].siteCode);
        this.updateRecordField('supplier', data[0].supplier);
        this.updateRecordField('poLine', data[0].poLine);
        this.updateRecordField('poReleaseNum', data[0].releaseNum);
        this.enableDisableWoRecFld();
        this.getAdditionalPartDataAndSuplierName();
    }

    filterStockRoomLocationDropDownList(gtMaster: GtMaster) {
        if (gtMaster.useAssetStockLocRel === "T") {
            let params: GtAssetToStockRoomDTO = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.inventoryService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#gtMasterStockRoomLocationWarningModal');
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.updateRecordField('stockRoomLocation', this.gtLocationList[0].location);
                        }
                        this.gtLocationList.unshift({location: ""});
                    }
                });
        } else {
            if (lodash.size(this.domain.gtLocationList) > 0) {
                this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            } else {
                this.gtLocationList = [];
            }
            this.gtLocationList.unshift({location: ""});
        }
    }

    clearPoRelatedData() {
        if (!this.record().workOrder) {
            this.record.update(r => ({
                ...r,
                poLine: null,
                poReleaseNum: null,
                siteCode: null,
                supplier: null,
                partNumber: null,
                partBuyer: null,
                partPlanner: null,
                partDesc: null,
                supplierName: null,
                shelfLife: null,
                storageLifeDays: 0,
                msdsNumber: null,
                roomLifeMinutes: null,
                handlingLifeMinutes: 0,
                handlingLifeWarningMinutes: 0,
                requalificationLimit: null,
                shelfLifeWarningDays: null,
                mslLevel: "1",
                shelfLifeWarningHours: null,
                shelfLifeExpirationDate: null,
                storageLifeExpirationDate: null,
                remainingRoomMinutes: null,
                remainingHandlingLifeMinutes: 0,
                shelfLifeWipExpirationDate: null,
                shelfLifeDaysWip: null,
                roomLifeWarningMinutes: null,
                coolerLifeMinutes: null,
                coolerLifeWarningMinutes: null,
                itemMasterUom: null
            }));
        } else {
            this.record.update(r => ({
                ...r,
                poLine: null,
                poReleaseNum: null,
                siteCode: null,
                supplier: null
            }));
        }
    }

    getDataByPoNumber() {
        const record = this.record();
        if (!record.poNumber || record.receiverNumber || record.workOrder) {
            return;
        }
        let params: PartNumberRequestDTO = {
            "poNumber":      record.poNumber.toUpperCase(),
            "releaseNum":    record.poReleaseNum as number,
            "poLine":        record.poLine,
            "businessUnit":  this.userData.businessUnit,
        };
        if (params.poNumber && (params.poLine || params.poLine == 0) && (params.releaseNum || params.releaseNum == 0)) {
            this.inventoryService
            .validatePO(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.clearSupplierAndSitecode();
                } else if (!isNullOrEmptyZeroAsNotNull(data.supplier)) {
                    this.updateRecordField('partNumber', data.partNumber);
                    this.updateRecordField('siteCode', data.siteCode);
                    this.updateRecordField('supplier', data.supplier);
                    this.getAdditionalPartDataAndSuplierName();
                } else {
                    this.clearPoRelatedData();
                }
            });
        }
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.copyRecordWIP.set(false);
        this.domain.newRecord.set(false);
    }

    // copyRecord Code start
    generateCopyRecord() {
        this.memoEdited.set(false);
        this.loadRecord(lodash.cloneDeep(this.domain.currentSelectedIM()));
        this.updateRecordField('inventoryItemNumber', "");
        this.updateRecordField('container', "");
        this.updateRecordField('requalificationPerformed', 0);
        if (!this.domain.copyPRNtoNewRecord) {
            this.updateRecordField('preReleaseNumber', "");
        }
        this.updateRecordField('revisedBy', this.userData.loginId);
        this.updateRecordField('dateRevised', null);
        this.updateRecordField('revision', 1);
        this.updateRecordField('commentMtsn', 0);
        this.updateRecordField('tcmInventoryPk', 0);
        const containerOpened = this.record().containerOpened ? this.record().containerOpened : "F";
        this.updateRecordField('containerOpened', containerOpened);
        this.updateRecordField('dateOfInventory', dateToFrmtDateDetailed(new Date().setSeconds(0, 0)));
        this.updateShelfLifeCalcDateType();
        this.formatForUi(this.record());
        return this.generateCopyOfAttachments(this.record());
    }

    generateCopyOfAttachments(record: TcmInventoryRecordType) {
        let attachmentPromise = Promise.resolve();
        if (record.attachmentGrp && record.attachmentGrp > 0) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {
                    "moduleType": null,
                    "rStatus": null,
                    "businessUnit": null,
                    "attachmentGrp": null
                },
                "copyToAttachmentDTO": {
                    "moduleType": null,
                    "rStatus": null,
                    "businessUnit": null,
                    "attachmentGrp": null,
                }
            };
            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'TCM';
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = record.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = record.attachmentGrp;
            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'TCM';
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
            attachmentPromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments( copyAttachmentsDTO ))
                .then( result => {
                    record.attachmentGrp = result;
                    this.inventoryMasterAttachSettings.attachmentGrp = record.attachmentGrp;
                } );
        }
        return attachmentPromise;
    }

    openRecNumberFindForm() {
        this.receiverFindForm.loadComponent().then(component => {
            component.showFindForm(this);
        });
    }

    queryCurrentReceiverNumber(onQuerySuccess: any) {
        // Query for the specific receiver instead of loading all receivers
        // Bug 2565697: This eliminates the 17-second delay from loading 50k+ receivers
        if (!this.record().receiverNumber) {
            onQuerySuccess(null);
            return;
        }
        let receiverQueryParams: FindFormReceiverRequestDTO = {
            "receiverNumber":  this.record().receiverNumber,  // ✅ Query specific receiver only
            "businessUnit":    this.record().businessUnit || this.userData.businessUnit,
            "isNotTraceble":   false,
            "isSerialized":    false,
            "isLotControlled": false
        };

        this.tipSharedService.angularDataService.findReceiverList( receiverQueryParams ).subscribe( data =>{
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // The API should return only matching receivers
                let receiverList = data.receiverList ? data.receiverList : [];
                if (receiverList.length > 0) {
                    onQuerySuccess(receiverList[0]);
                } else {
                    onQuerySuccess(null);
                }
            }
        });
    }

    receiverFindFormGridClickOK(selectedRows: ReceiverFindFormEvent) {
        hideModal('#receiverQuery');
        let selectedRow = selectedRows[0];
        if (selectedRow.inspStatus.toUpperCase() != "C") {
            this.record.update(r => ({
                ...r,
                receiverNumber: selectedRow.receiverNum,
                poNumber: selectedRow.poNumber ? selectedRow.poNumber.toUpperCase() : selectedRow.poNumber,
                poReleaseNum: selectedRow.releaseNum,
                poLine: selectedRow.lineNumber,
                contract: selectedRow.contract,
                project: selectedRow.wdsProject,
                supplier: selectedRow.supplier,
                siteCode: selectedRow.siteCode,
                partNumber: selectedRow.partNumber,
                purchasingUom: selectedRow.unitOfMeasure,
                receiverQuantity: selectedRow.lotQty,
                dateOfReceiver: selectedRow.dateRec
            }));
            this.domain.associatedRecordQty.set(selectedRow.lotQty  ?? 0);
            this.domain.risn = selectedRow.risn;
            this.getAdditionalPartDataAndSuplierName();
            this.dataChanged();
        } else {
            this.completedReceiverWarning();
        }
    }

    findReceiverOnBlur () {
        const record = this.record();
        if (record && record.receiverNumber) {
            this.queryCurrentReceiverNumber(receiverData => {
                if (receiverData) {
                    if (receiverData.inspStatus.toUpperCase() == "C") {
                        this.completedReceiverWarning();
                    } else {
                        this.record.update(r => ({
                            ...r,
                            receiverNumber: receiverData.receiverNum,
                            poNumber: receiverData.poNumber ? receiverData.poNumber.toUpperCase() : receiverData.poNumber,
                            poReleaseNum: receiverData.releaseNum,
                            poLine: receiverData.lineNumber,
                            contract: receiverData.contract,
                            project: receiverData.wdsProject,
                            supplier: receiverData.supplier,
                            siteCode: receiverData.siteCode,
                            partNumber: receiverData.partNumber,
                            purchasingUom: receiverData.unitOfMeasure,
                            receiverQuantity: receiverData.lotQty,
                            dateOfReceiver: receiverData.dateRec
                        }));
                        this.domain.associatedRecordQty.set(receiverData.lotQty  ?? 0);
                        this.domain.risn = receiverData.risn;
                        this.getAdditionalPartDataAndSuplierName();
                    }
                }
            });
        }
    }

    completedReceiverWarning() {
        this.tipSharedService.messageDialogBoxService.show("INVENTORY_MASTER_RECORDS_CANNOT_BE_CREATED_ON_A_COMPLETED_RECEIVER", this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
            this.updateRecordField('receiverNumber', "");
            $('#receiverNumberFld').focus();
        });
    }

    findWoOnBlur() {
        const record = this.record();
        if (record && record.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryService.getWorkOrder(params).subscribe(data => {
                if (data.workOrder) {
                    this.updateRecordField('partNumber', data.workOrder.partNumber);
                    this.domain.associatedRecordQty.set(data.workOrder.orderQty  ?? 0);
                    if (data.workOrder.lotCode) {
                        this.updateRecordField('lotCode', data.workOrder.lotCode);
                    }
                    if (this.record().partNumber) {
                        this.getAdditionalPartData();
                    }
                }
            });
        }
    }

    findPartNumberOnBlur() {
        const record = this.record();
        if (record && record.partNumber) {
            let params: FindPartNumberRequestDTO = {
                "partNumber":   record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getPartNumberList(params).subscribe(data => {
                if ( data.gItemMasterList && data.gItemMasterList.length > 0 ) {
                    let partNumberData = data.gItemMasterList ? data.gItemMasterList[0] : {};
                    this.updateRecordField('partNumber', partNumberData.partNumber);
                    if (this.record().partNumber) {
                        this.getAdditionalPartData();
                    }
                } else {
                    this.updateRecordField('partNumber', "");
                    this.tipSharedService.messageDialogBoxService.show(this.lang().INVALID_PN, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    findStorageLocationOnBlur(clearStockRoomLocation?: boolean) {
        if (clearStockRoomLocation) {
            this.updateRecordField('stockRoomLocation', null);
        }
        const record = this.record();
        if (record && record.toolNum) {
            let params: FindFormAssetNumberRequestDTO = {
                "toolNum":      record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findAssetNumberList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.gtLocationList = [];
                    return;
                }
                let valid = (data.gtMasterList && data.gtMasterList.length > 0);
                if (!valid) {
                    this.updateRecordField('toolNum', "");
                    this.gtLocationList = [];
                    if(this.domain.imSetup().toolNumValidate !== 'O') {
                        this.tipSharedService.messageDialogBoxService.show(this.lang().INVALID_TOOL_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.filterStockRoomLocationDropDownList(data.gtMasterList[0]);
                }
            });
        } else if (clearStockRoomLocation) {
            this.gtLocationList = [];
        }
    }

    insertPartNumber() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.updateRecordField('partNumber', selectedRow[0].partNumber);
            if (this.record().partNumber) {
                this.getAdditionalPartData();
            }
            this.dataChanged();
        }
    }

    openWorkOrderFindForm () {
        this.workOrderFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    selectWorkOrderFind (selectedRow: WorkOrderFindFormEvent) {
        this.updateRecordField('workOrder', selectedRow.workOrder);
        this.updateRecordField('priorityRating', selectedRow.priorityRating);
        this.updateRecordField('partNumber', selectedRow.partNumber);
        this.updateRecordField('customerId', selectedRow.customerId);
        this.updateRecordField('project', selectedRow.project);
        this.domain.associatedRecordQty.set(selectedRow.orderQty  ?? 0);
        if (selectedRow.lotCode) {
            this.updateRecordField('lotCode', selectedRow.lotCode);
        }
        if (this.record().partNumber) {
            this.getAdditionalPartData();
        }
        this.dataChanged();
    }

    enableDisableWoRecFld() {
        if (this.record().poNumber && (this.domain.newRecord() && !this.domain.copyRecordWIP())) {
            this.poNumChanged.set(true);
        } else {
            this.poNumChanged.set(false);
        }
    }

    drilldownInfoOpen(fieldName: string) {
        let caption = null;
        let type = null;
        let value = null;
        const record = this.record();
        switch (fieldName) {
            case "PLANNER":
                value = record.partPlanner;
                caption = this.lang().PLANNER;
                type = this.enums.INFO_DRILLDOWN_TYPE.PLANNER;
                break;
            case "BUYER":
                value = record.partBuyer;
                caption = this.lang().BUYER;
                type = this.enums.INFO_DRILLDOWN_TYPE.BUYER;
                break;
            case "RECEIVED_BY":
                value = record.receivedBy;
                caption = this.lang().RECEIVED_BY;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            case "INSPECTED_BY":
                value = record.inspectedBy;
                caption = this.lang().INSPECTED_BY;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            case "REVISED_BY":
                value = record.revisedBy;
                caption = this.lang().ASSIGNED_TO;
                type = this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO;
                break;
            default:
                break;
        }
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(value, caption, type);
        }, 0);
    }

    getSupplierName(supplier: string) {
        if (supplier) {
            let params:SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     supplier
            };
            this.inventoryService.getSupplierName(params).subscribe(data =>{
                this.updateRecordField('supplierName', data.supplierName);
            });
        }
    }

    getPartNumberInfo () {
        const record = this.record();
        if (record && record.partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryService.getItemMaster(params).subscribe(data => {
                if (data.itemMaster) {
                    let itemMaster = data.itemMaster || {};
                    this.updateRecordField('partDesc', itemMaster.partDesc);
                }
            });
        }
    }

    clickNoOnSoftWarningForCreate() {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            $('#containerInput').focus();
        }, 300);
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.memoEdit();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.inventoryTabMemoEditorComponent(), editorConfig);
    }

    updateExpirationDate() {
        if (this.domain.suppressDataChanged) {
            return;
        }
        const record = this.record();
        if (record.shelfLife != null && record.shelfLife != undefined) {
            if (record.manufactureDate) {
                let d = new Date(dateToFrmtDate(record.manufactureDate));
                d.setDate((d.getDate() + record.shelfLife));
                this.updateRecordField('shelfLifeExpirationDate', dateToFrmtDateYyyyMmDd(d));
            } else {
                let d = new Date(dateToFrmtDate(record.dateOfInventory));
                d.setDate((d.getDate() + record.shelfLife));
                this.updateRecordField('shelfLifeExpirationDate', dateToFrmtDateYyyyMmDd(d));
            }
        } else {
            this.updateRecordField('lifeLimitExpDate', null);
        }
        if (record.storageLifeDays != 0 && record.storageLifeDays) {
            if (record.manufactureDate) {
                let d = new Date(dateToFrmtDate(record.manufactureDate));
                d.setDate((d.getDate() + record.storageLifeDays));
                this.updateRecordField('storageLifeExpirationDate', dateToFrmtDateYyyyMmDd(d));
            } else {
                let d = new Date(dateToFrmtDate(record.dateOfInventory));
                d.setDate((d.getDate() + record.storageLifeDays));
                this.updateRecordField('storageLifeExpirationDate', dateToFrmtDateYyyyMmDd(d));
            }
        }
        if (record.lifeLimitDays) {
            if (record.manufactureDate) {
                let d = new Date(dateToFrmtDate(record.manufactureDate));
                d.setDate((d.getDate() + record.lifeLimitDays));
                this.updateRecordField('lifeLimitExpDate', dateToFrmtDateYyyyMmDd(d));
            } else {
                let d = new Date(dateToFrmtDate(record.lifeLimitExpDate));
                d.setDate((d.getDate() + record.lifeLimitDays));
                this.updateRecordField('lifeLimitExpDate', dateToFrmtDateYyyyMmDd(d));
            }
        } else {
            this.updateRecordField('lifeLimitExpDate', null);
        }
    }

    disablePoNumberFields() {
        const record = this.record();
        return this.disableFldBasedOnCondition() || record.workOrder || record.receiverNumber || !this.domain.newRecord();
    }

    isOnlyNullOrEmpty(field) {
        return ((field == null || field == "") && field != "0");
    }

    isPoNumberFieldsEmpty() {
        const record = this.record();
        return this.isOnlyNullOrEmpty(record.poNumber) && this.isOnlyNullOrEmpty(record.poReleaseNum) && this.isOnlyNullOrEmpty(record.poLine);
    }

    validateInitContainerQty(value: number) {
        let validateResult = {
            "validation":     true,
            "warningMessage": ""
        };
        let minNumber = 0, maxNumber = 10000000000;
        if (Number.isNaN(value) || isNullOrUndefined(value)) {
            if (isNullOrUndefined(value)) {
                validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QTY_BLANK");
            } else {
                validateResult.warningMessage = this.getVariMessage("INVALID_NUMERIC_FORMAT");
            }
            validateResult.validation = false;
        } else if (value <= minNumber) {
            validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MIN").replace('%1%', minNumber.toString());
            validateResult.validation = false;
        } else if (value >= maxNumber) {
            validateResult.warningMessage = this.getVariMessage("INITIAL_CONTAINER_QUANTITY_MAX").replace('%1%', maxNumber.toString());
            validateResult.validation = false;
        }
        return validateResult;
    }

    initContainerClickOk() {
        let initConainerQtyValidation = this.validateInitContainerQty(this.initContainerQtyFromModal);

        if (initConainerQtyValidation.validation == true) {
            hideModal('#initContainerQtyModal');
            this.handleInventoryRecordChange();
            this.findStorageLocationOnBlur();
        } else {
            this.tipSharedService.messageDialogBoxService.show(initConainerQtyValidation.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $("#initContainerQtyInModal").focus();
                }, 100);
            });
        }
    }

    initContainerClickCancel() {
        hideModal('#initContainerQtyModal');
        this.cancelChanges();
    }

    getNextContainerValue() {
        const record = this.record();
        super.getNextContainerVal(record.lotCode, record.partNumber).then(container => {
            this.updateRecordField('container', container);
        });
    }

    dateToFrmtDateDetailed(date: string) {
        return dateToFrmtDateDetailed(date);
    }

    dateToFrmtDate(date: string) {
        return dateToFrmtDate(date);
    }

    dateToFrmtDateDetailedCorrectHours(date: string) {
        return dateToFrmtDateDetailed(date);
    }

    getLocationCodesList () {
        let params: FindFormLocationCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'IM',
        };
        this.inventoryService.getLocationCodeList(params).subscribe(data => {
            if(data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if ( lodash.size(data.locationCodesList) > 0 ) {
                this.locationList = data.locationCodesList.map(item => item.locateCode);
            }
            this.locationList.unshift("");
        });
    }

    locationCodeChanged(): void {
        this.locationCodeEdited.set(true);
        this.dataChanged();
    }

    updateShelfLifeCalcDateType(updateDate: boolean = false): void {
        const record = this.record();
        if(record && record.shelfLifeCalcDateType) {
            let dateTypesArray = this.getShelfLifeCalcDateTypeOptions();
            this.shelfLifeCalcDateType = dateTypesArray.filter(d => d.displayKey == record.shelfLifeCalcDateType)[0].displayValue;

            if(updateDate) {
                if(record.shelfLifeCalcDateType == 'I') {
                    this.updateRecordField('manufactureDate', dateToFrmtDateYyyyMmDd(record.dateOfInventory));
                } else if(record.shelfLifeCalcDateType == 'R') {
                    this.updateRecordField('manufactureDate', dateToFrmtDateYyyyMmDd(record.dateOfReceiver));
                }

                this.updateExpirationDate();
            }
        } else {
            this.shelfLifeCalcDateType = 'N/A';
        }
    }

    updateDmWhereUsedList(inventoryList: TcmInventory[]): void {
        if (lodash.size(inventoryList)) {
            const inventorySettings = this.inventoryMasterAttachmentComponent().settings();
            this.inventoryMasterAttachSettings = {
                ...inventorySettings,
                dmWhereUsedDTOList: []
            };
            for (let inventory of inventoryList) {
                this.inventoryMasterAttachSettings.dmWhereUsedDTOList.push({
                    attachmentGrp: inventory.attachmentGrp ?? 0,
                    prevAttachGrp: this.domain.copyRecordWIP() ? 0 : inventorySettings.attachmentGrp,
                    moduleType:    this.inventoryMasterAttachSettings.moduleType,
                    businessUnit:  this.inventoryMasterAttachSettings.businessUnit,
                    seqSuppNum:    inventory.inventoryItemNumber,
                    partAssetNum:  inventory.partNumber,
                    attachBarName: "Inventory Master Comments"
                });
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.inventoryMasterAttachSettings],
                this.inventoryMasterAttachmentComponent().attachmentService,
                this.inventoryMasterAttachmentComponent().lang()
            );
        }
    }

    openAdjustmentModal() {
        this.clearAdjustmentModalData();
        showModal("#adjustmentModal");
    }

    adjustmentModalClickOk() {
        console.log("closeModal");
        if (isNullOrEmptyZeroAsNotNull(this.reasonForAdjustmentText())) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_REASON_FOR_ADJUSTMENT'),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus("reasonForAdjustmentTextId");
                });
        } else {
            this.updateRemQtyFromAdjustModal.set(true);
            this.saveData();
        }
    }

    clearAndHideAdjustModalData() {
        this.clearAdjustmentModalData();
        this.updateRemQtyFromAdjustModal.set(false);
        hideModal("#adjustmentModal");
    }

    clearAdjustmentModalData() {
        this.adjustmentQty.set(null);
        this.newRemainingContainerQty.set(null);
        this.reasonForAdjustmentText.set(null);
    }

    refreshAdjustmentQty() {
        let currentRemaininContainerQty
            = isNullOrEmptyZeroAsNotNull(this.record().remainingContainerQty)? 0: this.record().remainingContainerQty;
        this.newRemainingContainerQty.set(currentRemaininContainerQty + this.adjustmentQty());
    }

    isNullOrUndefined(field: any): boolean {
        return isNullOrUndefined(field);
    }

    isWorkOrderDisabled() {
        return this.disableFldBasedOnCondition() || this.record().receiverNumber || !isNullOrEmpty(this.record().poNumber) || this.domain.partNumberOnly() || this.domain.supplierRestricted();
    }

    isPartNumberDisabled() {
        return !this.domain.partNumberOnly() || (!this.domain.newRecord() && this.record().partNumber) || this.disableFldBasedOnCondition();
    }

    isPoNumberDisabled() {
        return this.disablePoNumberFields() || this.domain.partNumberOnly() || this.domain.supplierRestricted();
    }

    printSheetList(transactionSnList: number[]) {
        let params = {
            "transactionSnList": transactionSnList,
            "businessUnit":      this.userData.businessUnit
        };
        return this.tipDownloadFileComponent()
                   .downloadFileFromServer({method: 'PUT', name: 'label/printBondingMaterialLabel', fields: params});
    }

    disableAdjustButton() {
        return (this.disableEditRecord() || this.domain.newRecord());
    }

	onCommentUpdated() {
		this.isCommentModified.set(true);
	}

    getAdditionalPartDataAndSuplierName(): void {
        const record = this.record();
        if (record.partNumber) {
            this.getAdditionalPartData().then(() => {
                this.getSupplierName(record.supplier);
            })
        } else {
            this.getSupplierName(record.supplier);
        }
    }

    clearSupplierAndSitecode() {
        this.record.update(r => ({
            ...r,
            siteCode: "",
            supplier: ""
        }));
    }
}
