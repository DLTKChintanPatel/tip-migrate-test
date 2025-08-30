// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GPartGroup } from 'src/sm_client/app/common/dataservice/domain/gPartGroup.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PartGroupToCommonCritDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class PartGroupToCommonCritDomain extends EventQueueService<PartGroupToCommonCritDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GPartGroup, PartGroupToCommonCritDomainEventTypes> {
    partGroupCritList: any;
    currentRecordIndex: number;
    currentGridResults: (GPartGroup) [];
    recordEdited: boolean;
    currentSelectedRecord: GPartGroup;
    originalGridData: (GPartGroup) [];
    newRecord: boolean;
    queryData: PartGroupToCommonCritQuery;
    userData: PartGroupToCommonCritQuery; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    usingChildren: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'AMfrmAmPgrpToCrit389';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.ampartgrouptocommonrelation", "COMMON_CRITERIA_RELATION");
        this.clear();
    }
    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = "ampartgroup";
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + "tocommoncrit",
                "title":    formViewTitle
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

    setOriginalGridData(originalGridData: GPartGroup[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GPartGroup[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GPartGroup) {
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
            partGroup: "",
            partGroupDesc: "",
            usingChildren: false
        };
        this.userData = {
            partGroup: "",
            partGroupDesc: "",
            usingChildren: false
        };
    }

}

type PartGroupToCommonCritQuery = {
    partGroup?: string,
    partGroupDesc?: string,
    usingChildren?: boolean
}
