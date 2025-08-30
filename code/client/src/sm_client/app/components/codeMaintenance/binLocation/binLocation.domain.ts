// LINT_TAG ED0294294DF10460FEAB65417DC3362D78BF938DB9ADA6B2E4A1ED3DF37EB75C
'use strict'
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import {  GBinLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gBinLocationCodes.model.js';
import { isNull } from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type BinLocationDomainEventTypes = 'SET_WARNING_MESS' | 'RECORD_CHANGED' | 'DELETE_DATA' | 'SAVE_DATA' | 'CANCEL_DATA' | 'CREATE_DATA';

@Injectable({
    providedIn: 'root'
})
export class BinLocationDomain extends EventQueueService<BinLocationDomainEventTypes, any> implements DomainInterface  {

    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (GBinLocationCodes)[];
    originalGridDataResults: (GBinLocationCodes)[];
    businessUnit: string;
    currentRecordIndex: number;
    currentSelectedRecord: GBinLocationCodes;
    dataGrid: any;
    viewOnly: boolean;
    binLocationGridState: any;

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
        this.queryData = {};
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.userData = {
            "active":        true,
            "usingChildren": false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    public getbinLocationGridState(): any {
        return this.binLocationGridState;
    }

    public setbinLocationGridState(binLocationGridState: any): void {
        this.binLocationGridState = binLocationGridState;
    }

    public getCurrentSelectedRecord(): GBinLocationCodes {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GBinLocationCodes): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): GBinLocationCodes[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: GBinLocationCodes[]): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): GBinLocationCodes[] {
        return this.originalGridDataResults;
    }

    public setOriginalGridDataResults(originalGridDataResults: GBinLocationCodes[]): void {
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
    binLocationCode?: string;
    binLocationCodeDesc?: string; 
}

