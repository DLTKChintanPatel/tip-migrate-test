// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { AmCommCrit } from 'src/sm_client/app/common/dataservice/domain/AmCommCrit.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AmCommonCriteriaDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class AmCommonCriteriaDomain extends EventQueueService<AmCommonCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AmCommCrit, AmCommonCriteriaDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (AmCommCrit) [];
    recordEdited: boolean;
    currentSelectedRecord: AmCommCrit;
    originalGridData: (AmCommCrit) [];
    newRecord: boolean;
    queryData: QueryType;
    userData: QueryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    recordCreationInProcess: boolean;
    memoText: string;
    memoTextEdited: boolean;
    histReactivate: string;
    modifiedCritRecord: any;
    headerData: string;
    userAcceptedWarnings: string[];
    savedDataWarningMsgs: any[];
    focusId: string;
    ipDto: string;
    critCode: string;
    critDesc: string;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        this.menuAccessKey = 'AMfrmAmCommCrit389';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.amcommoncriteria", "COMMON_CRITERIA");
        this.tabInfoList[2].url = "app.amcommoncriteria.amcommoncriteriadetail";
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false
        };
        this.userData = {
            active: true,
            usingChildren: false
        };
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

    setOriginalGridData(originalGridData: AmCommCrit[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AmCommCrit[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AmCommCrit) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.critCode = currentSelectedRecord.critCode;
        this.businessUnit = currentSelectedRecord.businessUnit;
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
        this.histReactivate = 'F';
    }

    getNewRecord(queryData: any) {
        this.memoText = '';
        this.memoTextEdited = true;
        this.critCode = '';
        this.critDesc = '';
       
        return {
            "whoModified": queryData.loginId,
            "businessUnit": queryData.businessUnit,
            "attachmentGrp": 0,
            "attachmentGrpTemplate": 0,
            "amCommCritPk": 0,
            "critSn": 0,
            "critCode": '',
            "passFailRequired": 'F',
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
        this.userData = {
            active: true,
            usingChildren : false
        };
    }

}

interface QueryType {
    critCode?: string;
    critDesc?: string;
    active?: boolean;
    usingChildren?: boolean;
}
