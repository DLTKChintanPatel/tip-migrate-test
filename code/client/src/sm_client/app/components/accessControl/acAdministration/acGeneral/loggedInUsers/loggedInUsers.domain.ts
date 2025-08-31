// LINT_TAG BBAF90E0960053D65260F4E0C11D637A27EEAB32581543E4F9E858F0ED5A2779
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LoggedInUsersList } from "src/sm_client/app/common/dataservice/domain/loggedInUsersList.model";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { CODE_MAINTENANCE_TABS } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { CodeMaintenanceDomainInterface } from "src/sm_client/app/interfaces/codeMaintenanceDomain.interface";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type LoggedInUsersDomainEventTypes = DomainEventTypes | "LOGGED_IN_USERS_REFRESH";

@Injectable({
    providedIn : 'root',
})

export class LoggedInUsersDomain extends EventQueueService<LoggedInUsersDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<LoggedInUsersList, LoggedInUsersDomainEventTypes> {

    currentRecordIndex: number;
    currentGridResults: (LoggedInUsersList) [];
    recordEdited: boolean;
    currentSelectedRecord: LoggedInUsersList;  
    originalGridData: (LoggedInUsersList) [];
    newRecord: boolean;
    userData: queryDataType; 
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
    loggedInUsersListGridData : LoggedInUsersList[]; 
    accessType: string ;
    
    constructor(){
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'ACfrmLoggedInUser326';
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
                title: 'LICENSE_DETAILS',
            },
            {
                name: CODE_MAINTENANCE_TABS.CHART,
                url: 'chart',
                title: 'CHART',
            }]
    }

    onBusinessUnitUpdated(userData: any): void {  
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent(): boolean {
        return this.buIndependent;
    }

    clear (): void {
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

    getOriginalGridData(): LoggedInUsersList[] {
        return this.originalGridData;
    }

    getCurrentGridResults(): LoggedInUsersList[] {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord(): LoggedInUsersList {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: LoggedInUsersList[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: LoggedInUsersList[]): void {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: LoggedInUsersList): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting): void {
        this.gridSettings = gridSetting;
    }

    getMenuAccessKey(): string {
        return this.menuAccessKey;
    }

    getTabInfoList(): TabInfo[] {
        return this.tabInfoList;
    }

    clearFlags(): void {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent): void {
        this.dataGrid = dataGrid;
    }

    getDataGrid(): GridComponent {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean): void {
        this.viewOnly = viewOnly;
    }

    isViewOnly(): boolean {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean): void {
        this.recordEdited = recordEdited;
    }

    isRecordEdited(): boolean {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean): void {
        this.newRecord = newRecord;
    }

    isNewRecord(): boolean {
        return this.newRecord;
    }

    clearQueryData(): void {
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.queryData = {
            active: true,
            usingChildren: false
        };
    }
}

type queryDataType = {
    active?: boolean,
    usingChildren?: boolean,
    [key: string]: any;
}