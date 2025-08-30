// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/GCommCode.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CommodityCodeDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CommodityCodeDomain extends EventQueueService<CommodityCodeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GCommCode, CommodityCodeDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GCommCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GCommCode;
    originalGridData: (GCommCode) [];
    newRecord: boolean;
    queryData: QueryType;
    userData: QueryType; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    commRefNum: string;

    constructor () {
        super();

        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmCommodity953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.commoditycode", "COMMODITY_CODE");
        let additionalTab = (this.getAdditionalTabInfo());
        this.tabInfoList.push(additionalTab[0]);
        this.tabInfoList.push(additionalTab[1]);
        this.clear();
    }

    getAdditionalTabInfo() {
        return [{
           "name":   "CommodityCodeLoginIdRelation",
           "url":    "app.codemaintenance.commoditycode.commoditycodeloginidrelation",
           "title":  "LOGIN_ID_RELATION"
       },
       {
        "name":   "CommodityCodeClauseCodeRelation",
        "url":    "app.codemaintenance.commoditycode.commoditycodeclausecoderelation",
        "title":  "CLAUSE_ID_RELATION"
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
        this.currentSelectedRecord = {};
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

    setOriginalGridData(originalGridData: GCommCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GCommCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCommCode) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.commRefNum = currentSelectedRecord.commRefNum;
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
        this.commRefNum = this.currentSelectedRecord.commRefNum;
    }

    getNewRecord(userData: any) {
        this.commRefNum = "";
        return {
            "whoModified": userData.loginId,
            "businessUnit": userData.businessUnit,
            "opportunityCount": 1,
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
    }

}

interface QueryType {
    commDesc?: string;
    loginId?: string;
    clauseCode?: string;
    opportunityCount?: number;
    active?: boolean;
    usingChildren?: boolean;
    commRefNum?: string;
}
