// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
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
    currentRecordIndex: number;
    currentGridResults: (TraceElemTransactionsQueryResponseObj) [];
    recordEdited: boolean;
    currentSelectedRecord: TraceElemTransactionsQueryResponseObj;
    originalRecord: TraceElemTransactionsQueryResponseObj;
    originalGridData: (TraceElemTransactionsQueryResponseObj) [];
    newRecord: boolean;
    queryData: any; //Add properties, or create a separate type for queryData
    userData: any;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    isShopFloorTransaction : boolean;
    allAttachmentBarSettings: TipAttachmentBarComponent[];
    snSetupObj: SnSetupDTO;
    ncPwAdmin: NcPwadmin;
    accessType: string;
    siteCodeList: string[];
    hasCustomElement: any;
    sfeViewOnly: boolean;
    isTimeLapseElementInStep: boolean;
    timeLapseOperationBatchData: TimeLapseOperationDataForAllBatchesResponseDTO;
    timeLapseElementIndex: number;
    timeLapseBatchSelectGridData: TimeLapseBatchSelectListRecordDTO[];
    selectedWorkOrderData: ShopFloorWorkOrderItem;
    currentOperationInfo: ShopFloorOperationInfo;
    recordAssetGroupsGridData: any;
    customElementsUpdated: boolean;
    recordAssetSavedData: SnAssetCustomData[];
    currentSelectedBatch: SfeBatchRecords;
    createNewDisable: boolean;

    constructor () {
        super();
        this.buIndependent = true;
        if(this.isShopFloorTransaction){
            this.menuAccessKey = 'SFEfrmSfeProcess822';
        }else{
            this.menuAccessKey = 'SNfrmSnTransHist214';
        }
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.traceableelementtransactions");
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
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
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
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TraceElemTransactionsQueryResponseObj) {
        this.currentSelectedRecord = currentSelectedRecord || {};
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
        this.recordEdited = false;
        this.newRecord = false;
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
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }

    updateTabInfo() {
        if (this.isShopFloorTransaction) {
            this.tabInfoList = this.getTabInfoForSfe("app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist", 
                    "app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview");
        } else {
            this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.traceableelementtransactions");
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
        this.queryData = {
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
        };
    }

    recordIsEdited() {
        this.createNewDisable = true;
        this.recordEdited = true;
    }
}
