'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import {GComplaintCode} from "src/sm_client/app/common/dataservice/domain/gComplaintCode.model";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type ComplaintCodeDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ComplaintCodeDomain extends EventQueueService<ComplaintCodeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    gridDataResults: (GComplaintCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GComplaintCode;
    originalGridData: (GComplaintCode) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: { usingChildren: boolean; complaintCode: string; complaintDesc: string};
    userData: { usingChildren: boolean; complaintCode: string; complaintDesc: string};
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    active: boolean;
    complaintCodeGridState: any;
    viewOnly: boolean;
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
            "usingChildren": false,
            "complaintCode": "",
            "complaintDesc": "",
        };
        this.userData = {
            "usingChildren": false,
            "complaintCode": "",
            "complaintDesc": "",
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.viewOnly = false;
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

    getComplaintCodeGridState(): any {
        return this.complaintCodeGridState;
    }

    setComplaintCodeGridState(complaintCodeGridState: any): void {
        this.complaintCodeGridState = complaintCodeGridState;
    }
}