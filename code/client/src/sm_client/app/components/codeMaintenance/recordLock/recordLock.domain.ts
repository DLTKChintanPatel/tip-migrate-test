// LINT_TAG 5AD0CE617E22050088349319E1D968FF6063407DE694976C1FF267B60B45EEC7
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GLockFile } from 'src/sm_client/app/common/dataservice/domain/gLockFile.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type RecordLockDomainEventTypes = 'RECORD_LOCK_RECORD_CHANGED' | 'CANCEL_RECORD_LOCK_CHANGES' | 'DELETE_DATA' | 'SAVE_RECORD_LOCK_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class RecordLockDomain extends EventQueueService<RecordLockDomainEventTypes, any> implements DomainInterface {
    queryData: {
        recordLocked: boolean,
        includeChild: boolean,
        lockDateTo: Date,
        lockDateFrom: Date,
        lockSn: number,
        lockValue: string,
        lockBy: string,
        moduleCode: string,
        lockedForOffline: string,
    };
    userData: {
        recordLocked: boolean,
        includeChild: boolean,
        lockDateTo: Date,
        lockDateFrom: Date,
        lockSn: number,
        lockValue: string,
        lockBy: string,
        moduleCode: string,
        lockedForOffline: string,
    };
    recordEdited: boolean;
    saveDataDisable: boolean;
    originalGridData: (GLockFile)[];
    currentRecordLockGridResults: (GLockFile)[];
    moduleList: string[];
    businessUnit: string;
    currentSelectedRecord: GLockFile;
    currentRecordIndex: number;
    gridSettings: any;
    dataGrid: GridComponent;
    readOnly: boolean;

    constructor () {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        AP.set( this, {} );
        this.queryData = {
            recordLocked: true,
            includeChild: false,
            lockDateTo: null,
            lockDateFrom: null,
            lockSn: null,
            lockValue: null,
            lockBy: null,
            moduleCode: null,
            lockedForOffline: null,
        };
        this.userData = {
            recordLocked: true,
            includeChild: false,
            lockDateTo: null,
            lockDateFrom: null,
            lockSn: null,
            lockValue: null,
            lockBy: null,
            moduleCode: null,
            lockedForOffline: null,
        };
        this.recordEdited = false;
        this.currentSelectedRecord = {
            
        };
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordLockGridResults = [];
        this.moduleList = ["", "AC", "AM", "CA", "CH", "DM", "GT", "IP", "MD", "NC", "RI", "SFE", "SN", "SPC", "SR", "TCM", "TM"];
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentRecordLockGridResults;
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

    setOriginalGridData(originalGridData: any[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.currentRecordLockGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
