// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';

import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { QueryBuilderConfig, QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TcmPwadmin } from 'src/sm_client/app/common/dataservice/domain/tcmPwadmin.model';
import { ViewAllocationDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ViewAllocationsDomainEventTypes = 'VIEW_OVERRIDE' | 'RECORD_CHANGED' | 'PRINT_LABEL';

@Injectable({
  providedIn: 'root',
})
export class ViewAllocationsDomain extends EventQueueService<ViewAllocationsDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (ViewAllocationDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: ViewAllocationDTO;
    currentSelectedRecordList: ViewAllocationDTO[];
    originalGridData: (ViewAllocationDTO) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    queryArg: QueryBuilderConfig;
    qfQuery: QueryBuilderQueryType;
    pwAdmin: TcmPwadmin;
    moduleSetup: boolean;

    constructor () {
        super();
        this.buIndependent = true;
        
        this.menuAccessKey = 'TCMfrmViewAllocations998';
        this.queryArg = null;
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.viewallocations", "VIEW_ALLOCATIONS");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.qfQuery = null;
        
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

    setOriginalGridData(originalGridData: ViewAllocationDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ViewAllocationDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ViewAllocationDTO) {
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

    }

}
