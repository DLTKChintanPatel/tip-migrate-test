'use strict';

import $log from 'hlog';
import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import {GComplaintCode} from "../../../common/dataservice/domain/gComplaintCode.model";

const AP = new WeakMap();

export type ComplaintCodeDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ComplaintCodeDomain extends EventQueueService<ComplaintCodeDomainEventTypes, any> implements DomainInterface {
    mapSource: DataSource;
    currentRecordIndex: number;
    gridDataResults: (GComplaintCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GComplaintCode;
    originalGridData: (GComplaintCode) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: { usingChildren: boolean; complaintCode: string; complaintDesc: string};
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    active: boolean;
    complaintCodeGridState: any;
    viewOnly: boolean;
    constructor () {
        super();
        AP.set( this, {} );
        this.mapSource = undefined;
        this.active = true;
        this.queryData = {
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
    }

    dumpToLog () {
        $log.info( 'complaintCodeDomain ', AP.get( this ) );
    }

    public getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: any): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): any {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: any): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): any {
        return this.gridDataResults;
    }

    public setOriginalGridDataResults(gridDataResults: any): void {
        this.gridDataResults = gridDataResults;
    }

    public getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    public setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    public getComplaintCodeGridState(): any {
        return this.complaintCodeGridState;
    }

    public setComplaintCodeGridState(complaintCodeGridState: any): void {
        this.complaintCodeGridState = complaintCodeGridState;
    }
}