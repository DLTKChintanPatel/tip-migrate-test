// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DetectionControlDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class DetectionControlDomain extends EventQueueService<DetectionControlDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<FmeDetectionControl, DetectionControlDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (FmeDetectionControl) [];
    recordEdited: boolean;
    currentSelectedRecord: FmeDetectionControl;
    originalGridData: (FmeDetectionControl) [];
    newRecord: boolean;
    queryData: {
        usingChildren: boolean,
        active: boolean,
        [key: string]: any;
    };
    userData: {
        usingChildren: boolean,
        active: boolean,
        [key: string]: any;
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
        this.menuAccessKey = 'FMEfrmFmeDetectionControl1103';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.detectioncontrol", "DETECTION_CONTROL");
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
            usingChildren: false,
            active: true,
            detectionControl: null
        };
        this.userData = {
            usingChildren: false,
            active: true,
            detectionControl: null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
    }

    getNewRecord(userData: any) {
        return {
            "businessUnit":         userData.businessUnit,
            "RStatus":              'A',
            "whoModified": userData.loginId
        };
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

    setOriginalGridData(originalGridData: FmeDetectionControl[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: FmeDetectionControl[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: FmeDetectionControl) {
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
            usingChildren: false,
            active: true,
            detectionControl: null
        };
        this.userData = {
            usingChildren: false,
            active: true,
            detectionControl: null
        };
    }

}
