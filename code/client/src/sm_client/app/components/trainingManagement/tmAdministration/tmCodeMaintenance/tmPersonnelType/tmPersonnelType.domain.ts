// LINT_TAG 29016E4719CACF690F098736664F5522808F7F371D2D441198C84D00ADA7F453
'use strict'
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { TmPersonnelType } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelType.model';
import { isNull } from 'lodash';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type TmPersonnelTypeDomainEventTypes = 'SET_WARNING_MESS'
 | 'RECORD_CHANGED' 
 | 'DELETE_DATA'
  | 'SAVE_DATA' 
  | 'CANCEL_DATA'
   | 'CREATE_DATA';

@Injectable({
    providedIn: 'root'
})   

export class TmPersonnelTypeDomain extends EventQueueService<TmPersonnelTypeDomainEventTypes, any> implements DomainInterface {
    
    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (TmPersonnelType)[];
    currentGridResults: (TmPersonnelType)[];
    currentRecordIndex: number;
    currentSelectedRecord: TmPersonnelType;
    businessUnit: string;
    viewOnly: boolean;
    tmPersonnelTypeGridState: any;
    dataGrid: any;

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
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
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

    public getTmPersonnelTypeGridState(): any {
        return this.tmPersonnelTypeGridState;
    }

    public setTmPersonnelTypeGridState(tmPersonnelTypeGridState: any): void {
        this.tmPersonnelTypeGridState = tmPersonnelTypeGridState;
    }

    public getCurrentSelectedRecord(): TmPersonnelType {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: TmPersonnelType): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): TmPersonnelType[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: TmPersonnelType[]): void {
        this.originalGridData = originalGridData;
    }

    public getCurrentGridResults(): TmPersonnelType[] {
        return this.currentGridResults;
    }

    public setCurrentGridResults(currentGridResults: TmPersonnelType[]): void {
        this.currentGridResults = currentGridResults;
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
    personnelType?: string;
    personnelTypeDesc?: string;
}
