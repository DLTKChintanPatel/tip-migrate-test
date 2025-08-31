// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { ChPersonListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chPersonListResponseDTO.model';
import { ChApprovalGroupListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chApprovalGroupListResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChPersonOrApprovalGroupDomainEventTypes = DomainEventTypes;
export type RecordType = ChPersonListResponseDTO | ChApprovalGroupListResponseDTO;
@Injectable({
  providedIn: 'root',
})
export class ChPersonOrApprovalGroupDomain extends EventQueueService<ChPersonOrApprovalGroupDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RecordType, ChPersonOrApprovalGroupDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (RecordType) [];
    recordEdited: boolean;
    currentSelectedRecord: RecordType;
    originalGridData: (RecordType) [];
    userData: QueryType; 
    queryData: QueryType;
    businessUnit: string;
    newRecord: boolean;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    queryScreen: string;
    queriedScreen: string;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CHfrmViewPersonOrApprGrp508';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.chpersonorapprovalgroup");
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
        this.userData = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
        this.queryData = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
        this.queryScreen = 'P';
        this.queriedScreen = 'P';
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

    setOriginalGridData(originalGridData: RecordType[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: RecordType[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RecordType) {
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

    clearFlags(): void {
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
        this.userData = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
        this.queryData = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
        this.queryScreen = 'P';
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