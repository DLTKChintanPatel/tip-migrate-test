// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from './../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaVoidDomainEventTypes = DomainEventTypes | "QUERY_TAB_CLEAR_CLICKED";

@Injectable({
  providedIn: 'root',
})
export class CaVoidDomain extends EventQueueService<CaVoidDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, CaVoidDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    userData: queryDataType; //Add properties, or create a separate type for queryData
    queryData: queryDataType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    customTabSettings: CustomTabInfoListSettings;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'CAfrmCaVoid160';
        this.customTabSettings = this.setCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.cavoid", this.customTabSettings);
        this.clear();
    }

    setCustomTabSettings() {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      "list",
                "title":    "LIST"
            },
            {
                "name":     "form",
                "url":      "form",
                "title":    "VOID_CORRECTIVE_ACTION"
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
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.queryData = {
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
        this.userData = {
            active: true,
            usingChildren : false
        };
        this.queryData = {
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
