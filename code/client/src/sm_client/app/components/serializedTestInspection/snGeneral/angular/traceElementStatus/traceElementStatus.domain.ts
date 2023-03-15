// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TraceElementQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElementQueryResponseObj.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

export type TraceElementStatusDomainEventTypes = DomainEventTypes | 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' | 'DELETE_RECORD' ;

@Injectable({
  providedIn: 'root',
})
export class TraceElementStatusDomain extends EventQueueService<TraceElementStatusDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TraceElementQueryResponseObj, TraceElementStatusDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TraceElementQueryResponseObj) [];
    recordEdited: boolean;
    currentSelectedRecord: TraceElementQueryResponseObj;
    originalSelectedRecord: TraceElementQueryResponseObj;
    originalGridData: (TraceElementQueryResponseObj) []; 
    newRecord: boolean;
    queryData: any; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    accessType: string;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = true;
        // Set your menu access param key here
        this.menuAccessKey = 'SNfrmSnItemStatus214';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.traceelementstatus");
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
        this.originalSelectedRecord = {};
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

    setOriginalGridData(originalGridData: TraceElementQueryResponseObj[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TraceElementQueryResponseObj[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TraceElementQueryResponseObj) {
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
            serialNumber: "",
            partNumber: "",
            workOrder: "",
            partRevision: null,
            lastOperation: null,
            stepOrder: null,
            subStepOrder: null,
            insp: undefined,
            manuf: undefined,
            osp: undefined,
            passOrFail: "",
            nextOperation: "",
            nextOpStepOrder: "",
            nextOpSubStepOrder: "",
            factoryCode: "",
            locationCode: "",
            operator: "",
            dateOfOperationFrom: null,
            dateOfOperationTo: null,
            ncSeqNumber: "",
            workCenter: "",
            engineering: "F",
            manufacturing: "F",
            phatom: "F",
            dateCode: "",
            lotCode: "",
            heatCode: "",
            traceCode: "",
            project: "",
            routeTempUsed: "",
            routeTempRev: null,
            planner: "",
            dateReleasedFrom: null,
            dateReleasedTo: null,
            dateCompSchedFrom: null,
            dateCompSchedTo: null,
            workOrderStatus: "",
            priority: "",
        };
    }

    recordIsEdited(){
        this.recordEdited = true;
    }
}
