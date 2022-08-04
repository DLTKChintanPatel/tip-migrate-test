// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';

export type ChPersonOrApprovalGroupDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ChPersonOrApprovalGroupDomain extends EventQueueService<ChPersonOrApprovalGroupDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, ChPersonOrApprovalGroupDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: QueryType; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    queryScreen: string;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CHfrmViewPersonOrApprGrp508';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.chpersonorapprovalgroup", "PERSON_OR_APPROVAL_GROUP");
        this.tabInfoList.pop();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
        this.queryScreen = 'P';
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

    setOriginalGridData(originalGridData: TempEmptyModel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TempEmptyModel[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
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
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
    }

}


type PersonType = {
    loginId?: string,
    deptNum?: string,
    firstName?: string,
    lastName?: string,
    orderBy?: string
}

type ApprovalGroupType = {
    approvalGroup?: string,
    description?: string
}


type QueryType = {
    person: PersonType,
    approvalGroup: ApprovalGroupType,
    usingChildren: boolean;
}