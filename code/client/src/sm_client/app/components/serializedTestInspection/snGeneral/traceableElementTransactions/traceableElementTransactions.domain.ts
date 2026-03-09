'use strict';

import { Injectable, signal } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { SfeBatchRecords } from 'src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model';
import { SnAssetCustomData } from 'src/sm_client/app/common/dataservice/domain/snAssetCustomData.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { TimeLapseBatchSelectListRecordDTO } from 'src/sm_client/app/common/dataservice/dto/timeLapseBatchSelectListRecordDTO.model';
import { TimeLapseOperationDataForAllBatchesResponseDTO } from 'src/sm_client/app/common/dataservice/dto/timeLapseOperationDataForAllBatchesResponseDTO.model';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { ShopFloorOperationInfo, ShopFloorWorkOrderItem } from 'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { ExportLicensePartNumberRel } from 'src/sm_client/app/components/codeMaintenance/exportLicense/exportLicensePartNumberRel/exportLicensePartNumberRel.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TraceableElementTransactionsDomainEventTypes = DomainEventTypes | 'OPERATION_CHANGED' | 'DELETE_RECORD' | 'UPDATE_RECORD_AND_SAVE';

@Injectable({
  providedIn: 'root',
})
export class TraceableElementTransactionsDomain extends EventQueueService<TraceableElementTransactionsDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TraceElemTransactionsQueryResponseObj, TraceableElementTransactionsDomainEventTypes> {
    // Boolean state flags
    readonly recordEdited = signal<boolean>(false);
    readonly newRecord = signal<boolean>(false);
    readonly viewOnly = signal<boolean>(false);
    readonly isShopFloorTransaction = signal<boolean>(false);
    readonly sfeViewOnly = signal<boolean>(false);
    readonly isTimeLapseElementInStep = signal<boolean>(false);
    readonly customElementsUpdated = signal<boolean>(false);
    readonly createNewDisable = signal<boolean>(false);

    // Main data objects
    readonly currentSelectedRecord = signal<TraceElemTransactionsQueryResponseObj>({});
    readonly originalRecord = signal<TraceElemTransactionsQueryResponseObj>({});
    readonly queryData = signal<any>({});

    // Configuration/setup objects
    readonly snSetupObj = signal<SnSetupDTO>(null);
    readonly ncPwAdmin = signal<NcPwadmin>(null);
    readonly hasCustomElement = signal<any>(null);
    readonly currentSelectedBatch = signal<SfeBatchRecords>(null);

    // Arrays for display
    originalGridData: TraceElemTransactionsQueryResponseObj[];
    readonly currentGridResults = signal<TraceElemTransactionsQueryResponseObj[]>([]);
    readonly allAttachmentBarSettings = signal<TipAttachmentBarComponent[]>([]);
    readonly siteCodeList = signal<string[]>([]);
    readonly timeLapseBatchSelectGridData = signal<TimeLapseBatchSelectListRecordDTO[]>([]);
    readonly recordAssetGroupsGridData = signal<any>([]);
    readonly recordAssetSavedData = signal<SnAssetCustomData[]>([]);

    // Complex domain objects
    readonly timeLapseOperationBatchData = signal<TimeLapseOperationDataForAllBatchesResponseDTO>(null);
    readonly selectedWorkOrderData = signal<ShopFloorWorkOrderItem>(null);
    readonly currentOperationInfo = signal<ShopFloorOperationInfo>(null);

    // UI state 
    readonly accessType = signal<string>('');
    readonly timeLapseElementIndex = signal<number>(0);

    // Properties that remain regular 
    currentRecordIndex: number;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    constructor () {
        super();
        this.buIndependent = true;
        if(this.isShopFloorTransaction()){
            this.menuAccessKey = 'SFEfrmSfeProcess822';
        }else{
            this.menuAccessKey = 'SNfrmSnTransHist214';
        }
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/traceableelementtransactions");
        this.clear();
        this.clearQueryData();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.originalGridData = [];
        this.currentGridResults.set([]);
        this.currentSelectedRecord.set({});
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: TraceElemTransactionsQueryResponseObj[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TraceElemTransactionsQueryResponseObj[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: TraceElemTransactionsQueryResponseObj) {
        this.currentSelectedRecord.set(currentSelectedRecord || {});
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnly();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEdited();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord.set(newRecord);
    }

    isNewRecord() {
        return this.newRecord();
    }

    updateTabInfo() {
        if (this.isShopFloorTransaction()) {
            this.tabInfoList = this.getTabInfoForSfe("/app/shopfloorexecution/sfetransactions/sfetraceableelementtransactionslist",
                    "/app/shopfloorexecution/sfetransactions/sfetraceableelementtransactionsformview");
        } else {
            this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/traceableelementtransactions");
        }
    }

    getTabInfoForSfe(listUrl: string, formViewUrl: string): TabInfo[] {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      listUrl,
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      formViewUrl,
                "title":    "FORM_VIEW"
            }
        ]
    }

    clearQueryData(){
        this.queryData.set({
            active: true,
            usingChildren : false,
            rstatus: "T",
            serialNumber: "",
            dateCode: "",
            lotCode: "",
            heatCode: "",
            traceCode: "",
            partNumber: "",
            workOrder: "",
            prevWorkOrder: "",
            workCenter: "",
            factoryCode: "",
            locationCode: "",
            toolNumber: "",
            sequenceNumber: null,
            operator: "",
            queueHours: null,
            partRevision: "",
            inspectionPartRevision: "",
            operationCode: "",
            stepOrder: null,
            subStepOrder: null,
            inspection: undefined,
            manuf: undefined,
            osp: undefined,
            nextOperationCode: "",
            nextOperationStepOrder: null,
            nextOperationSubStepOrder: null,
            dateOfOperationFrom: null,
            dateOfOperationTo: null,
            ncNumber: "",
            operatorResponsible: "",
            defectCode: "",
            referenceDesignator: "",
            defectQuantity: null,
            component: "",
            supplier: "",
            siteCode: "",
            project: "",
            routingTempUsed: "",
            routingTempRev: null,
            planner: "",
            dateReleasedFrom: null,
            dateReleasedTo: null,
            dateCompletionScheduledFrom: null,
            dateCompletionScheduledTo: null,
            workOrderStatus: "",
            priority: "",
            workShift: "",
            groupNumber: "",
            engineering: undefined,
            phantom: undefined,
            manufacturing: undefined,
            nextWorkCenter: "",
        });
    }

    recordIsEdited() {
        this.createNewDisable.set(true);
        this.recordEdited.set(true);
    }
}
