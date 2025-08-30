// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { RiCommodityToCommonDTO } from 'src/sm_client/app/common/dataservice/dto/riCommodityToCommonDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CommodityToCommonCritDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CommodityToCommonCritDomain extends EventQueueService<CommodityToCommonCritDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface< GCommCode, CommodityToCommonCritDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: ( GCommCode) [];
    recordEdited: boolean;
    currentSelectedRecord:  GCommCode;
    originalGridData: ( GCommCode) [];
    newRecord: boolean;
    queryData: RiCommodityQuery; //Add properties, or create a separate type for queryData
    userData: RiCommodityQuery;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    usingChildren: boolean;
    commodityCritList: RiCommodityToCommonDTO[];

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'RIfrmRiCommodityToCriteria70';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.ricommoditytocommonrelation", "COMMON_CRITERIA_RELATION");
        this.clear();
    }

    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string, formViewUrl?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        formViewUrl = formViewUrl ? formViewUrl : "formview";
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      "app.ricommoditytocommonrelation.ricommodityquery",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      "app.ricommoditytocommonrelation.ricommoditycodelist",
                "title":    "COMMODITY_CODE_LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      "app.ricommoditytocommonrelation.ricommoditytocommoncrit",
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
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.commodityCritList = [];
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

    setOriginalGridData(originalGridData:  GCommCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults:  GCommCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord:  GCommCode) {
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
            commodityCode: null,
            description: null
        };
        this.userData = {
            active: true,
            usingChildren : false,
            commodityCode: null,
            description: null
        };
    }

}

type RiCommodityQuery = {
    commodityCode?: string,
    description?: string,
    active?:  boolean,
    usingChildren?: boolean,
}
