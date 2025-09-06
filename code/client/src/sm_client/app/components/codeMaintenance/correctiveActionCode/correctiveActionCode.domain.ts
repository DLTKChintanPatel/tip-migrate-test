'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GCaCode } from 'src/sm_client/app/common/dataservice/domain/gCaCode.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type CorrectiveActionCodeDomainEventTypes = 'SAVE_DATA' | 'RECORD_CHANGED' | 'CANCEL_DATA' | 'CREATE_DATA' | 'DELETE_DATA';
const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class CorrectiveActionCodeDomain extends EventQueueService<CorrectiveActionCodeDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    active: boolean;    
    queryData: {usingChildren: boolean, correctCode: string, correctLongDesc: string, appliesToFracas: boolean, caTrace: boolean, chTrace: boolean, ncTrace: boolean};
    userData: {usingChildren: boolean, correctCode: string, correctLongDesc: string, appliesToFracas: boolean, caTrace: boolean, chTrace: boolean, ncTrace: boolean};
    viewOnly: boolean;
    originalGridData: GCaCode [];
    gridSettings: {};
    gridDataResults: GCaCode [];
    currentRecordIndex: number;
    currentSelectedRecord: GCaCode;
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
            correctCode: null,
            correctLongDesc: null,
            appliesToFracas: null,
            caTrace: null,
            chTrace: null,
            ncTrace: null,
        };
        this.userData = {
            usingChildren: false,
            correctCode: null,
            correctLongDesc: null,
            appliesToFracas: null,
            caTrace: null,
            chTrace: null,
            ncTrace: null,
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

    getGridDataResults() {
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

    setOriginalGridData(originalGridData: GCaCode[]) {
        this.originalGridData = originalGridData;
    }

    setGridDataResults(gridDataResults: GCaCode[]) {
        this.gridDataResults = gridDataResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCaCode) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}