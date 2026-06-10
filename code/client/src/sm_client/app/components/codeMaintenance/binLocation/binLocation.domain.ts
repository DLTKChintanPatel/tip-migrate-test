'use strict'
import { Injectable, signal, WritableSignal } from '@angular/core';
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

    // Signal properties
    recordEdited: WritableSignal<boolean> = signal(false);
    newRecord: WritableSignal<boolean> = signal(false);
    saveDataDisable: WritableSignal<boolean> = signal(true);
    originalGridData: WritableSignal<GBinLocationCodes[]> = signal<GBinLocationCodes[]>([]);
    currentSelectedRecord: WritableSignal<GBinLocationCodes> = signal<GBinLocationCodes>({} as GBinLocationCodes);
    viewOnly: WritableSignal<boolean> = signal(true);

    // Non-signal properties
    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    originalGridDataResults: (GBinLocationCodes)[];
    businessUnit: string;
    currentRecordIndex: number;
    dataGrid: any;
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
        this.recordEdited.set(true);
        this.newRecord.set(true);
        this.saveDataDisable.set(false);
    }

    recordIsEdited() {
        this.recordEdited.set(true);
        this.saveDataDisable.set(false);
    }

    saveCancel() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.saveDataDisable.set(true);
    }

    clear () {
        this.active = true;
        this.queryData = {};
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.saveDataDisable.set(true);
        this.originalGridData.set([]);
        this.currentSelectedRecord.set({} as GBinLocationCodes);
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData().slice(),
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
        return this.currentSelectedRecord();
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GBinLocationCodes): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {} as GBinLocationCodes;
        }
        this.currentSelectedRecord.set(currentSelectedRecord);
    }

    public getOriginalGridData(): GBinLocationCodes[] {
        return this.originalGridData();
    }

    public setOriginalGridData(originalGridData: GBinLocationCodes[]): void {
        this.originalGridData.set(originalGridData);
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

