'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CmChangeDisposition } from 'src/sm_client/app/common/dataservice/domain/cmChangeDisposition.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChangeDispositionDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ChangeDispositionDomain extends EventQueueService<ChangeDispositionDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<CmChangeDisposition, ChangeDispositionDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (CmChangeDisposition) [];
    recordEdited: boolean;
    currentSelectedRecord: CmChangeDisposition;
    originalGridData: (CmChangeDisposition) [];
    newRecord: boolean;
    queryData: ChangeDispositionQueryData;
    userData: ChangeDispositionQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CMfrmChangeDisposition1133';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/codemaintenance/changedisposition", "CHANGE_DISPOSITION");
        this.clear();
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

    setOriginalGridData(originalGridData: CmChangeDisposition[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CmChangeDisposition[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmChangeDisposition) {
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
            "businessUnit":         userData.businessUnit,
            "RStatus":              'A',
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
            usingChildren: false
        };
        this.userData = {
            active: true,
            usingChildren: false
        };
    }

}

interface ChangeDispositionQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    changeDisposition?: string;
    changeDispositionDesc?: string;
}
