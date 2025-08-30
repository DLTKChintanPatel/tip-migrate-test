// LINT_TAG 286FD29A744B931374928EDF559692834747AD9E5EF125EC75B13585FC358BE0
'use strict'
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { NcTaskCode } from 'src/sm_client/app/common/dataservice/domain/ncTaskCode.model';
import { isNull } from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type TaskCodeDomainEventTypes = 'SET_WARNING_MESS'
 | 'RECORD_CHANGED' 
 | 'DELETE_DATA'
  | 'SAVE_DATA' 
  | 'CANCEL_DATA'
   | 'CREATE_DATA';

@Injectable({
    providedIn: 'root'
})   
export class TaskCodeDomain extends EventQueueService<TaskCodeDomainEventTypes, any> implements DomainInterface {
   
    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (NcTaskCode)[];
    currentTaskCodeGridResults: (NcTaskCode)[];
    currentRecordIndex: number;
    currentSelectedRecord: NcTaskCode;
    businessUnit: string;
    viewOnly: boolean;
    taskCodeGridState: any;
    dataGrid: any;
    allAttachmentBarSettings: any[];
    usingChildren: boolean;

    constructor () {
      super();
      this.clear();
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

    clear() {
        this.active = true;
        this.queryData = {
            "active": true,
            "usingChildren": false,
        };
        this.userData = {
            "active": true,
            "usingChildren": false,
        };
        this.currentSelectedRecord = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentTaskCodeGridResults = [];
        this.allAttachmentBarSettings = [];
        this.viewOnly = false;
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

    public getTaskCodeGridState(): any {
        return this.taskCodeGridState;
    }

    public setTaskCodeGridState(taskCodeGridState: any): void {
        this.taskCodeGridState = taskCodeGridState;
    }

    public getCurrentSelectedRecord(): NcTaskCode {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: NcTaskCode): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): NcTaskCode[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: NcTaskCode[]): void {
        this.originalGridData = originalGridData;
    }

    public getCurrentTaskCodeGridResults(): NcTaskCode[] {
        return this.currentTaskCodeGridResults;
    }

    public setCurrentTaskCodeGridResults(currentTaskCodeGridResults: NcTaskCode[]): void {
        this.currentTaskCodeGridResults = currentTaskCodeGridResults;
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
    taskCode?: string,
    taskDesc?: string,
    skillLevel?: string,
}

