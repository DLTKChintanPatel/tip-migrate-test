// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../common/dataservice/domain/tempEmptyModel.model';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from '../common/enums-angular';
import { DomainEventTypes, TabInfo } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';

export type ProcessToCommonRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ProcessToCommonRelationDomain extends EventQueueService<ProcessToCommonRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, ProcessToCommonRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean, 
        process?: string, processDesc?: string; }; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    relationDataEdited: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'IPfrmIpProcessToCrit121';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.processtocommonrelation", "COMMON_CRITERIA_RELATION", "PROCESS_LIST");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.relationDataEdited = false;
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
            active: true,
            usingChildren: false,
            process: "",
            processDesc: ""

        };
    }


    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string, listTabTitle?: string) {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + ".processtocommonrelationquery",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + ".processtocommonrelationlist",
                "title":    listTabTitle ? listTabTitle : "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + '.processtocommoncriteria',
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }

}
