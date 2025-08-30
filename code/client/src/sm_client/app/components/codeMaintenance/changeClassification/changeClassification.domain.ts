// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CmChangeClassification } from "src/sm_client/app/common/dataservice/domain/cmChangeClassification.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChangeClassificationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ChangeClassificationDomain extends EventQueueService<ChangeClassificationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<CmChangeClassification, ChangeClassificationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (CmChangeClassification) [];
    recordEdited: boolean;
    currentSelectedRecord: CmChangeClassification;
    originalGridData: (CmChangeClassification) [];
    newRecord: boolean;
    queryData: {
        active: boolean,
        usingChildren: boolean,
        changeClassification: string,
        changeClassificationDesc: string
    };
    userData: {
        active: boolean,
        usingChildren: boolean,
        changeClassification: string,
        changeClassificationDesc: string
    };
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
        this.menuAccessKey = 'CMfrmChangeClassification1133';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.changeclassification", "CHANGE_CLASSIFICATION");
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
            usingChildren: false,
            changeClassification: "",
            changeClassificationDesc: ""
        };
        this.userData = {
            active: true,
            usingChildren: false,
            changeClassification: "",
            changeClassificationDesc: ""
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

    setOriginalGridData(originalGridData: CmChangeClassification[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CmChangeClassification[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmChangeClassification) {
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
            "businessUnit": userData.businessUnit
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
            usingChildren: false,
            changeClassification: "",
            changeClassificationDesc: ""
        };
        this.userData = {
            active: true,
            usingChildren: false,
            changeClassification: "",
            changeClassificationDesc: ""
        };
    }

}
