// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DmVoidDocumentDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class DmVoidDocumentDomain extends EventQueueService<DmVoidDocumentDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<DmDocument, DmVoidDocumentDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (DmDocument) [];
    recordEdited: boolean;
    currentSelectedRecord: DmDocument;
    originalGridData: (DmDocument) [];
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
    dmTypeCodeList: DmType[];
    dmTypeList: string[];
    
    toggleBtns: string[];
    toggleBtn?: string;
    toggleBtn2?: string;

    allOpenStatusSelected: boolean = true;
    allOpenTypeSelected: boolean = false;
    customTabSettings: CustomTabInfoListSettings;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'DMfrmDmVoid657';
        this.customTabSettings = this.setCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.dmvoiddocument", this.customTabSettings);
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
                "title":    "VOID_DOCUMENT"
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

    setOriginalGridData(originalGridData: DmDocument[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: DmDocument[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: DmDocument) {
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
            usingChildren : false,
            selectedStatus: [ "WE", "WA", "WR" ],
        };
        this.userData = {
            active: true,
            usingChildren : false,
            selectedStatus: [ "WE", "WA", "WR" ],
        };

        this.toggleBtn = this.toggleBtns[0];
        this.toggleBtn2 = this.toggleBtns[1];
        this.allOpenStatusSelected = true;
        this.allOpenTypeSelected = false;
    }

}

type queryDataType = {
    active?: boolean;
    usingChildren?: boolean;
    [key: string]: any;
}
