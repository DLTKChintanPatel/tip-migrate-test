// LINT_TAG 9053CC30D4BA95C4F816B7A6CF459EE30B072DB477E2EB35F78C23163D5CD944
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TmWorkShift } from 'src/sm_client/app/common/dataservice/domain/tmWorkShift.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type WorkShiftDomainEventTypes =  
     'RECORD_CHANGED' |
     'WORK_SHIFT_RECORD_CHANGED' |
     'CREATE_WORK_SHIFT_RECORD' |
     'SAVE_WORK_SHIFT_CHANGES' |
     'DELETE_WORK_SHIFT_RECORD' |
     'CANCEL_WORK_SHIFT_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class WorkShiftDomain extends EventQueueService<WorkShiftDomainEventTypes, any> implements DomainInterface {
    active: boolean;
    queryData: {
        usingChildren: boolean,
        [key: string]: any;
    };
    userData: {
        usingChildren: boolean,
        [key: string]: any;
    };
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: TmWorkShift[];
    gridDataResults: (TmWorkShift) [];
    currentWorkShiftGridResults: any[];
    businessUnit: any;
	currentRecordIndex: number;
	currentSelectedRecord: any;
    currentRowIndex: any;
    dataGrid: GridComponent;
    viewOnly: boolean;
    gridSettings: any;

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
        AP.set(this, {});
        this.active = true;
        this.queryData = {
            usingChildren: false
        };
        this.userData = {
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentWorkShiftGridResults = [];
        this.gridDataResults = [];
    }

    getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getOriginalGridData(): any {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: any): void {
        this.originalGridData = originalGridData;
    }

    getOriginalGridDataResults(): any {
        return this.gridDataResults;
    }

    setOriginalGridDataResults(gridDataResults: any): void {
        this.gridDataResults = gridDataResults;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'workShiftDomain ', AP.get( this ) );
    }

    static factory () {
        return new WorkShiftDomain();
    }
}

