// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { ApqRecord } from 'src/sm_client/app/common/dataservice/domain/ApqRecord.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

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
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        this.menuAccessKey = 'APQfrmApqEscalation1079';
        this.tabInfoList = this.getDefaultTabInfoList("app.apqescalation", "RESULT");
        this.clear();
    }

     getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.RESULT,
                "url":      baseUrl + "result",
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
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