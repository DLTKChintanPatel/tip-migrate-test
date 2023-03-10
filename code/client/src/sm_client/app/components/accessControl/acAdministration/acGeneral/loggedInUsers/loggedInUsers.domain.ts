// LINT_TAG BBAF90E0960053D65260F4E0C11D637A27EEAB32581543E4F9E858F0ED5A2779
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { CODE_MAINTENANCE_TABS } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { CodeMaintenanceDomainInterface } from "src/sm_client/app/interfaces/codeMaintenanceDomain.interface";

export type LoggedInUsersDomainEventTypes = DomainEventTypes;

@Injectable({
    providedIn : 'root',
})


export class LoggedInUsersDomain extends EventQueueService<LoggedInUsersDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, LoggedInUsersDomainEventTypes> {
    

    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: queryDataType; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    showAllBu: boolean;
    customTabInfoListSettings: CustomTabInfoListSettings;




    constructor(){
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'ACfrmLoggedInUser326';
        //this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.accesscontrol.loggedinusers","LOGGED_IN_USERS");
        this.customTabInfoListSettings = this.getCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.accesscontrol.loggedinusers", this.customTabInfoListSettings);
        
        this.clear();
        this.showAllBu = true;
    }

    getCustomTabSettings() : CustomTabInfoListSettings {
        return [
            {
                name: CODE_MAINTENANCE_TABS.LIST,
                url: 'list',
                title: 'LIST',
            },
            {
                name: CODE_MAINTENANCE_TABS.CHART,
                url: 'chart',
                title: 'CHART',
            },
        ]
    }

    

    /*
    constructor () {
        this.active = true;
        this.loggedInUsersListGridData = [];
        this.currentGridResults = [];
        this.showAllBu = true;
        this.gridSettings = {};
        this.selectedRow = null;
    }

    
onBusinessUnitUpdated(userData: any): any
    shouldClear(userData: any): boolean
    clear(): any
    */
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    clear () {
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

    }







    
}

type queryDataType = {
    active?: boolean,
    usingChildren?: boolean,
    [key: string]: any;
}