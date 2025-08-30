// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { ChVoidComplaintResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chVoidComplaintResponseDTO.model';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChVoidComplaintDomainEventTypes = DomainEventTypes | "QUERY_TAB_CLEAR_CLICKED";

@Injectable({
  providedIn: 'root',
})
export class ChVoidComplaintDomain extends EventQueueService<ChVoidComplaintDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<ChVoidComplaintResponseDTO, ChVoidComplaintDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (ChVoidComplaintResponseDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: ChVoidComplaintResponseDTO;
    originalGridData: (ChVoidComplaintResponseDTO) [];
    newRecord: boolean;
    queryData: queryDataType; //Add properties, or create a separate type for queryData
    userData: queryDataType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    toggleBtn: number = 1;
    partNumberMRUValues?: string[];
    customerMRUValues?: string[];
    chNumberMRUValues?: string[];
    customTabSettings: CustomTabInfoListSettings;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'CHfrmChVoid508';
        this.customTabSettings = this.setCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.chvoidcomplaint", this.customTabSettings);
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
                "title":    "VOID_COMPLAINT"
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

    setOriginalGridData(originalGridData: ChVoidComplaintResponseDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ChVoidComplaintResponseDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ChVoidComplaintResponseDTO) {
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
