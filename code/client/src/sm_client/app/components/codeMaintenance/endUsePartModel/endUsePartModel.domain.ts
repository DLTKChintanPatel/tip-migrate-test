'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import DataSource from 'devextreme/data/data_source';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type EndUsePartModelDomainEventTypes = 'SAVE_END_USE_PART_MODEL_CHANGES' |
    'CREATE_END_USE_PART_MODEL_RECORD' |
    'DELETE_END_USE_PART_MODEL_RECORD' |
    'END_USE_PART_MODEL_RECORD_CHANGED' |
    'CANCEL_END_USE_PART_MODEL_CHANGES';

@Injectable({
  providedIn: 'root',
})
export class EndUsePartModelDomain extends EventQueueService<EndUsePartModelDomainEventTypes, any> implements DomainInterface {
    businessUnit: string,
    recordEdited: boolean,
    newRecord: boolean,
    currentSelectedRecord: GModelNumber,
    originalGridData: GModelNumber[],
    originalGridDataResults: GModelNumber[],
    queryData: Query,
    userData: Query,
    screenReadOnly: boolean;
    mapSource?: DataSource;
    currentRecordIndex: number,
    endUsePartModelGridState: any,
    dataGrid: GridComponent,
    saveDataDisable: boolean;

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

    clear () {
        this.currentRecordIndex = -1;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.screenReadOnly = false;
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.userData = {
            "active":        true,
            "usingChildren": false
        };
        this.mapSource = null;
        this.dataGrid = null;
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    public getEndUsePartModelGridState(): any {
        return this.endUsePartModelGridState;
    }

    public setEndUsePartModelGridState(endUsePartModelGridState: any): void {
        this.endUsePartModelGridState = endUsePartModelGridState;
    }

    public getCurrentSelectedRecord(): GModelNumber {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GModelNumber): void {
        this.currentSelectedRecord = currentSelectedRecord == null ? {} : currentSelectedRecord;
    }

    public getOriginalGridData(): GModelNumber[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: GModelNumber[]): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): GModelNumber[] {
        return this.originalGridDataResults;
    }

    public setOriginalGridDataResults(originalGridDataResults: GModelNumber[]): void {
        this.originalGridDataResults = originalGridDataResults;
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
    modelNumber?: string;
    modelDesc?: string;
    loginid?: string;
}
