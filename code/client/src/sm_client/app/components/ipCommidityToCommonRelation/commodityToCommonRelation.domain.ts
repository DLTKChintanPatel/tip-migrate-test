// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { IpCommodityToCommonCritResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritResponseDTO.model';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CommodityToCommonRelationDomainEventTypes = DomainEventTypes | "COMMODITY_RECORD_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class IpCommodityToCommonRelationDomain extends EventQueueService<CommodityToCommonRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GCommCode, CommodityToCommonRelationDomainEventTypes> {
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
    newQueryExecuted: boolean;
    commodityToCriteriaData: IpCommodityToCommonCritResponseDTO[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'IPfrmIpCommodityToCriteria121';
        this.tabInfoList = this.getDefaultTabInfoList();
        this.clear();
    }

    getDefaultTabInfoList() {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      "app.ipcommoditytocommonrelation.commoditytocommonquery",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      "app.ipcommoditytocommonrelation.commoditytocommonlist",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":     "app.ipcommoditytocommonrelation.commoditytocommoncriteria",
                "title":    "COMMODITY_TO_COMMON_RELATION"
            }
        ]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData && !this.businessUnit && this.businessUnit !== userData.businessUnit);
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
    }

}

interface QueryType {
    commodityCode?: string;
    description?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    usingChildren?: boolean;
    active?: boolean;
}
