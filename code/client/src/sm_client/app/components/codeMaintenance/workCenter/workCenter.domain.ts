// LINT_TAG 40A1F853AD2AFEBE10D03F11384D5997FCCAF38492E247C04DAA82A521AED9D3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type WorkCenterDomainEventTypes = 'SAVE_DATA' | 'RECORD_CHANGED' | 'CANCEL_DATA' | 'CREATE_DATA' | 'DELETE_DATA';
const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class WorkCenterDomain extends EventQueueService<WorkCenterDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    active: boolean;
    queryData: {usingChildren: boolean, workCenter: string, wcDesc: string};
    userData: {usingChildren: boolean, workCenter: string, wcDesc: string};
    viewOnly: boolean;
    originalGridData: GWorkCenter [];
    gridSettings: {};
    gridDataResults: GWorkCenter [];
    currentRecordIndex: number;
    currentSelectedRecord: GWorkCenter;
    dataGrid: GridComponent;
    
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
        this.clear();
    }

    shouldClear(userData: any): boolean {
        return userData && this.businessUnit != userData.businessUnit;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {
            usingChildren: false,
            workCenter: null,
            wcDesc: null,
        };
        this.userData = {
            usingChildren: false,
            workCenter: null,
            wcDesc: null,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentWorkCenterGridResults() {
        return this.gridDataResults;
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

    setOriginalGridData(originalGridData: GWorkCenter[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentWorkCenterGridResults(currentWorkCenterGridResults: GWorkCenter[]) {
        this.gridDataResults = currentWorkCenterGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GWorkCenter) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}