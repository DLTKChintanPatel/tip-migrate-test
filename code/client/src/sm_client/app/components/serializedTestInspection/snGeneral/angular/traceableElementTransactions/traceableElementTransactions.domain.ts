// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { SnSetupDTO } from 'src/sm_client/app/common/dataservice/dto/snSetupDTO.model';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

export type TraceableElementTransactionsDomainEventTypes = DomainEventTypes | 'OPERATION_CHANGED' | 'DELETE_RECORD';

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
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    isShopFloorTransaction : boolean;
    allAttachmentBarSettings: any[];
    snSetupObj: SnSetupDTO;
    ncPwAdmin: NcPwadmin;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = true;
        
        // Set your menu access param key here
        this.menuAccessKey = 'ACfrmAcTempEmpty330';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.traceableelementtransactions", "TRACEABLE_ELEMENT_TRANSACTIONS");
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
        // this.queryData = {
        //     active: true,
        //     usingChildren: false
        // };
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
        this.currentSelectedRecord = currentSelectedRecord;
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

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren : false
        };
    }

}
