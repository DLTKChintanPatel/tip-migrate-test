'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { ApqRecord } from 'src/sm_client/app/common/dataservice/domain/ApqRecord.model';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';

export type ApqEscalationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ApqEscalationDomain extends EventQueueService<ApqEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<ApqRecord, ApqEscalationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (ApqRecord) [];
    recordEdited: boolean;
    currentSelectedRecord: ApqRecord;
    originalGridData: (ApqRecord) [];
    newRecord: boolean;
    queryData: QueryType;
    userData: QueryType;
    queriedData: QueryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    allOpenStatusSelected: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'APQfrmApqEscalation1079';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/apqescalation", "RESULT", "result");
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
            "selectedStatus": [ "NEW", "WP", "WA", "WCL" ],
        };
        this.userData = {
            "selectedStatus": [ "NEW", "WP", "WA", "WCL" ],
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.allOpenStatusSelected = true;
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

    setOriginalGridData(originalGridData: ApqRecord[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ApqRecord[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ApqRecord) {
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
            "selectedStatus": [],
        };
        this.userData = {
            "selectedStatus": [],
        };
        this.allOpenStatusSelected = false;
    }

}

interface QueryType {
    selectedStatus?: string[];
    apqType?: string[];
    apqNumber?: string;
    nextEscDate?: Date ;
}