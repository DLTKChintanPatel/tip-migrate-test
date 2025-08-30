// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/GProcessCode.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import {CODE_MAINTENANCE_TABS} from "src/sm_client/app/components/common/enums-angular";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProcessToCommonRelationDomainEventTypes = DomainEventTypes | "PROCESS_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class AmProcessToCommonRelationDomain extends EventQueueService<ProcessToCommonRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GProcessCode, ProcessToCommonRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GProcessCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GProcessCode;
    originalGridData: (GProcessCode) [];
    newRecord: boolean;
    queryData: { usingChildren: boolean; processCode: string; description: string;};
    userData: { usingChildren: boolean; processCode: string; description: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();

        this.buIndependent = false;
        this.menuAccessKey = 'AMfrmAmProcToCrit389';
        this.tabInfoList = this.getDefaultTabInfoList("COMMON_CRITERIA_RELATION");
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
            usingChildren: false,
            processCode: "",
            description: ""
        };
        this.userData = {
            usingChildren: false,
            processCode: "",
            description: ""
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
            usingChildren : false,
            processCode: "",
            description: ""
        };
        this.userData = {
            usingChildren : false,
            processCode: "",
            description: ""
        };
    }

    getDefaultTabInfoList( formViewTitle?: string) {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      "app.amprocesstocommonrelation.amprocessquery",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      "app.amprocesstocommonrelation.amprocesscodelist",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      "app.amprocesstocommonrelation.amprocesstocommoncrit",
                "title":    formViewTitle
            }
        ]
    }

}
