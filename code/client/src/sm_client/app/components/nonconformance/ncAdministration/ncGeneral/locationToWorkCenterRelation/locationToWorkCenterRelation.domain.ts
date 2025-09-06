import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})
export class LocationToWorkCenterRelationDomain extends EventQueueService<DOMAIN_EVENT_TYPES, any> implements DomainInterface, CodeMaintenanceDomainInterface<GLocationCodes, DOMAIN_EVENT_TYPES> {
    businessUnit: string;
    originalGridData: GLocationCodes[];
    currentGridResults: GLocationCodes[];
    currentSelectedRecord: GLocationCodes;
    currentRecordIndex: number;
    gridSettings: any;
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    newRecord: boolean;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    queryData: {
        usingChildren: boolean,
        locateCode: string
    };
    userData: {
        usingChildren: boolean,
        locateCode: string
    };
    
    constructor() {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmLocationToWorkCenter953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.locationtoworkCenterrelation", "WORK_CENTER_RELATION", "result");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
        this.clearFlags();
        this.clearQueryData();
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
        this.gridSettings = {};
    }

    getOriginalGridData(): GLocationCodes[] {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: GLocationCodes[]): void {
        this.originalGridData = originalGridData;
    }

    getCurrentGridResults(): GLocationCodes[] {
        return this.currentGridResults;
    }

    setCurrentGridResults(currentGridResults: GLocationCodes[]): void {
        this.currentGridResults = currentGridResults;
    }

    getCurrentSelectedRecord(): GLocationCodes {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GLocationCodes) {
        this.currentSelectedRecord = currentSelectedRecord ?? {};
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any): void {
        this.gridSettings = gridSetting;
    }

    getDataGrid(): GridComponent {
        return this.dataGrid;
    }

    setDataGrid(dataGrid: GridComponent): void {
        this.dataGrid = dataGrid;
    }

    isRecordEdited(): boolean {
        return this.recordEdited;
    }

    setRecordEdited(recordEdited: boolean): void {
        this.recordEdited = recordEdited;
    }

    isNewRecord(): boolean {
        return this.newRecord;
    }

    setNewRecord(newRecord: boolean): void {
        this.newRecord = newRecord;
    }

    isViewOnly(): boolean {
        return this.viewOnly;
    }

    setViewOnly(viewOnly: boolean): void {
        this.viewOnly = viewOnly;
    }

    isBuIndependent(): boolean {
        return this.buIndependent;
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

    getNewRecord(queryData: any): any {
        return {};
    }

    clearQueryData(){
        this.queryData = {
            usingChildren: false,
            locateCode:    ''
        };
        this.userData = {
            usingChildren: false,
            locateCode:    ''
        };
    }
}
