// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/gProcessCode.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProcessToCommonRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ProcessToCommonRelationDomain extends EventQueueService<ProcessToCommonRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GProcessCode, ProcessToCommonRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GProcessCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GProcessCode;
    originalGridData: (GProcessCode) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean, 
        process?: string, processDesc?: string; }; 
    userData: { active: boolean; usingChildren: boolean, 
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
        
        this.menuAccessKey = 'IPfrmIpProcessToCrit121';
        this.tabInfoList = this.getDefaultTabInfoList("app.processtocommonrelation", "COMMON_CRITERIA_RELATION", "PROCESS_LIST");
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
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

    setOriginalGridData(originalGridData: GProcessCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GProcessCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GProcessCode) {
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

    getNewRecord(queryData: any) {
        return {
            "whoModified": queryData.loginId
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

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren: false,
            process: "",
            processDesc: ""
        };
        this.userData = {
            active: true,
            usingChildren: false,
            process: "",
            processDesc: ""
        };
    }

}
