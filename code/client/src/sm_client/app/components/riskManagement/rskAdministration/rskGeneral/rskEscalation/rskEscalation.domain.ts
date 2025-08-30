// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { RskRecord } from 'src/sm_client/app/common/dataservice/domain/rskRecord.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RskEscalationDomainEventTypes = DomainEventTypes | "QUERY_TAB_CLEAR_CLICKED";

@Injectable({
  providedIn: 'root',
})
export class RskEscalationDomain extends EventQueueService<RskEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RskRecord, RskEscalationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (RskRecord) [];
    recordEdited: boolean;
    currentSelectedRecord: RskRecord;
    originalGridData: (RskRecord) [];
    newRecord: boolean;
    queryData: queryDataType;
    userData: queryDataType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    numberOfRecords?: number;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'RSKfrmRskEscalation1121';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.rskescalation", "RESULT");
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
        this.currentSelectedRecord = null;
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

    setOriginalGridData(originalGridData: RskRecord[]) {
        this.originalGridData = originalGridData;
        this.numberOfRecords = this.originalGridData.length;
    }

    setCurrentGridResults(currentGridResults: RskRecord[]) {
        this.currentGridResults = currentGridResults;
        this.numberOfRecords = this.currentGridResults.length;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskRecord) {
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
        this.userData = {
            active: true,
            usingChildren : false
        };
        this.dispatchEvent("QUERY_TAB_CLEAR_CLICKED");
    }

}

type queryDataType = {
    active?: boolean;
    usingChildren?: boolean;
    [key: string]: any;
}
