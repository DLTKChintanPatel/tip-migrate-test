// LINT_TAG F2A367EFFBC0B4F8F3F7A0592A017B6B5E4A44521467D18D73EBE74473488FED
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/gProcessCode.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type ProcessCodeDomainEventTypes = 'RECORD_CHANGED' | 'SAVE_DATA' |'CANCEL_DATA'| 'CREATE_DATA' |'DELETE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeDomain extends EventQueueService<ProcessCodeDomainEventTypes, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    mapSource: any[];
    active: boolean;
    queryData: {
        processCode: string,
        processDesc: string,
        appliesToAm: boolean,
        appliesToCa: boolean,
        appliesToIp: boolean,
        appliesToNcCreate: boolean,
        appliesToNcIdent: boolean,
        appliesToSr: boolean,
        customerApproval: boolean,
        processCategory: string,
        processIntS: string,
        processIntSRev: string,
        processSRev: string,
        processSpec: string,
        specialProcess: string,
        usingChildren: boolean,
    };
    userData: {
        processCode: string,
        processDesc: string,
        appliesToAm: boolean,
        appliesToCa: boolean,
        appliesToIp: boolean,
        appliesToNcCreate: boolean,
        appliesToNcIdent: boolean,
        appliesToSr: boolean,
        customerApproval: boolean,
        processCategory: string,
        processIntS: string,
        processIntSRev: string,
        processSRev: string,
        processSpec: string,
        specialProcess: string,
        usingChildren: boolean,
    };
    originalGridData: (GProcessCode)[];
    gridSettings: any;
    gridDataResults: (GProcessCode)[];
    currentRecordIndex: number;
    currentSelectedRecord: GProcessCode;
    businessUnit: string;
    viewOnly: boolean;
    dataGrid: GridComponent;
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
        this.mapSource = [];
        this.active = true;
        this.queryData ={
            processCode: null,
            processDesc: null,
            appliesToAm: null,
            appliesToCa: null,
            appliesToIp: null,
            appliesToNcCreate: null,
            appliesToNcIdent: null,
            appliesToSr: null,
            customerApproval: null,
            processCategory: null,
            processIntS: null,
            processIntSRev: null,
            processSRev: null,
            processSpec: null,
            specialProcess: null,
            usingChildren: false,
        };
        this.userData ={
            processCode: null,
            processDesc: null,
            appliesToAm: null,
            appliesToCa: null,
            appliesToIp: null,
            appliesToNcCreate: null,
            appliesToNcIdent: null,
            appliesToSr: null,
            customerApproval: null,
            processCategory: null,
            processIntS: null,
            processIntSRev: null,
            processSRev: null,
            processSpec: null,
            specialProcess: null,
            usingChildren: false,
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

    getCurrentGridResults() {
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

    setOriginalGridData(originalGridData: any[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.gridDataResults = currentGridResults;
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