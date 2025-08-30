// LINT_TAG 3B97FB382AC607472A4D92F4033DE239DF74CF263CDC23D6790CB8E63BC0A580
'use strict'
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { ChProductGroup } from 'src/sm_client/app/common/dataservice/domain/chProductGroup.model';
import { isNull } from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type ProductGroupDomainEventTypes = 'SET_WARNING_MESS' | 'RECORD_CHANGED' | 'DELETE_DATA' | 'SAVE_DATA' | 'CANCEL_DATA' | 'CREATE_DATA';

@Injectable({
    providedIn: 'root'
})
export class ProductGroupDomain extends EventQueueService<ProductGroupDomainEventTypes, any> implements DomainInterface {
    
    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (ChProductGroup)[];
    currentGridDataResults: (ChProductGroup)[];
    currentRecordIndex: number;
    currentSelectedRecord: ChProductGroup;
    businessUnit: string;
    viewOnly: boolean;
    productGroupGridState: any;
    dataGrid: any;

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

    public getproductGroupGridState(): any {
        return this.productGroupGridState;
    }

    public setproductGroupGridState(productGroupGridState: any): void {
        this.productGroupGridState = productGroupGridState;
    }

    public getCurrentSelectedRecord(): ChProductGroup {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: ChProductGroup): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): ChProductGroup[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: ChProductGroup[]): void {
        this.originalGridData = originalGridData;
    }

    public getCurrentGridDataResults(): ChProductGroup[] {
        return this.currentGridDataResults;
    }

    public setCurrentGridDataResults(currentGridDataResults: ChProductGroup[]): void {
        this.currentGridDataResults = currentGridDataResults;
    }

    public getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    public setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    clear () {
        this.active = true;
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
        this.currentGridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.viewOnly = false;
      
    }

}

interface Query {
    active?: boolean; 
    usingChildren?: boolean;
    productGroup?: string;
    productGroupDesc?: string; 
}