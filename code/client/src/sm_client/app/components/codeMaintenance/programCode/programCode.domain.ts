// LINT_TAG 4F3AED89A96C93EC597A69553D9F9652FBA7A4D5D4B27AFF188B562A08CED7AC
'use strict';

import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GProgramCode} from "src/sm_client/app/common/dataservice/domain/gProgramCode.model";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type ProgramCodeDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ProgramCodeDomain extends EventQueueService<ProgramCodeDomainEventTypes, any> implements DomainInterface {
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
    originalGridData: GProgramCode [];
    gridDataResults: GProgramCode [];
    programCodeGridState: any;
    currentRecordIndex: number;
    currentSelectedRecord: GProgramCode;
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
        this.programCodeGridState = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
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

    getProgramCodeGridState(): any {
        return this.programCodeGridState;
    }

    setProgramCodeGridState(programCodeGridState: any): void {
        this.programCodeGridState = programCodeGridState;
    }
}