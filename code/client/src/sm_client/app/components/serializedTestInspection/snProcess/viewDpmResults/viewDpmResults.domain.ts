// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { ViewDpmResultsResponse } from 'src/sm_client/app/common/dataservice/dto/viewDpmResultsResponse.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ViewDpmResultsDomainEventTypes = DomainEventTypes | '';

@Injectable({
  providedIn: 'root',
})
export class ViewDpmResultsDomain extends EventQueueService<ViewDpmResultsDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<ViewDpmResultsResponse, ViewDpmResultsDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (ViewDpmResultsResponse) [];
    recordEdited: boolean;
    currentSelectedRecord: ViewDpmResultsResponse;
    originalGridData: (ViewDpmResultsResponse) [];
    newRecord: boolean;
    queryData: any;
    userData: any;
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
        this.buIndependent = true;
        this.menuAccessKey = 'SNfrmViewDPMResults5';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.viewdpmresults");
        let additionalTab = {
            "name":   "ipRecord",
            "url":    "app.viewdpmresults.viewdpmresultsiprecord",
            "title":  "INSPECTION"
        };
        this.tabInfoList.push(additionalTab);
        this.clearQueryData();
        this.clear();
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
        this.currentRecordIndex = 0;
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

    setOriginalGridData(originalGridData: ViewDpmResultsResponse[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ViewDpmResultsResponse[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ViewDpmResultsResponse) {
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
            partNumber: "",
            partGrp: "",
            operationCode: "",
            opportunities: null,
            defects: null,
            onePointDpm: null,
            threePointDpm: null,
            dateCalculatedFrom: null,
            dateCalculatedTo: null,
            appliesToAll: false,
            appliesToIp: false,
            appliesToSn: true,
        };
        this.userData = {
            partNumber: "",
            partGrp: "",
            operationCode: "",
            opportunities: null,
            defects: null,
            onePointDpm: null,
            threePointDpm: null,
            dateCalculatedFrom: null,
            dateCalculatedTo: null,
            appliesToAll: false,
            appliesToIp: false,
            appliesToSn: true,
        };
    }
}
