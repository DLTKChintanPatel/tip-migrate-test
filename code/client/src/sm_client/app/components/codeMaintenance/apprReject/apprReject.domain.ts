// LINT_TAG 286FD29A744B931374928EDF559692834747AD9E5EF125EC75B13585FC358BE0
'use strict'
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { GApprReject } from 'src/sm_client/app/common/dataservice/domain/gApprReject.model';
import { isNull } from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type ApprRejectDomainEventTypes = 'SET_WARNING_MESS'
 | 'RECORD_CHANGED' 
 | 'DELETE_DATA'
  | 'SAVE_DATA' 
  | 'CANCEL_DATA'
   | 'CREATE_DATA';

@Injectable({
    providedIn: 'root'
})   
export class ApprRejectDomain extends EventQueueService<ApprRejectDomainEventTypes, any> implements DomainInterface {
   
    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (GApprReject)[];
    currentGridDataResults: (GApprReject)[];
    currentRecordIndex: number;
    currentSelectedRecord: GApprReject;
    businessUnit: string;
    viewOnly: boolean;
    apprRejectGridState: any;
    dataGrid: any;
    booleanFields: (string)[];

    constructor () {
        super();
        this.clear();
    }

    clear() {
        this.active = true;
        this.queryData = {
            "active": true,
            "usingChildren": false
        };
        this.userData = {
            "active": true,
            "usingChildren": false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.currentGridDataResults = [];
        this.booleanFields = this.getBooleanFields();
       }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    getBooleanFields() {
        return [
            "appliesToCa",
            "appliesToCh",
            "appliesToDm",
            "appliesToNc"
        ];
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

    public getApprRejectGridState(): any {
        return this.apprRejectGridState;
    }

    public setApprRejectGridState(apprRejectGridState: any): void {
        this.apprRejectGridState = apprRejectGridState;
    }

    public getCurrentSelectedRecord(): GApprReject {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GApprReject): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): GApprReject[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: GApprReject[]): void {
        this.originalGridData = originalGridData;
    }

    public getCurrentGridDataResults(): GApprReject[] {
        return this.currentGridDataResults;
    }

    public setCurrentGridDataResults(currentGridDataResults: GApprReject[]): void {
        this.currentGridDataResults = currentGridDataResults;
    }

    public getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    public setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

}

interface Query {
    active?: boolean; 
    usingChildren?: boolean;
    apprRejectReason?: string;
    apprRejectDesc?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToDm?: string;
    appliesToNc?: string;
}

