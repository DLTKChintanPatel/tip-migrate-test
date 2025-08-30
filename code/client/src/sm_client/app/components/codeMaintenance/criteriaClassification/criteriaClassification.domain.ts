// LINT_TAG 2481BAD60F3077D06B6FE0FD9FD2CEDB89B8B548BF50D970EA4B421C1E4BD5A6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { isNull } from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type criterialClassificationDomainEventTypes = 
'CRITERIA_CLASSIFICATION_RECORD_CHANGED' 
| 'SAVE_CRITERIA_CLASSIFICATION_CHANGES'

@Injectable({
    providedIn: 'root'
})
export class CriteriaClassificationDomain extends EventQueueService<criterialClassificationDomainEventTypes, any> implements DomainInterface {

    mapSource: DataSource;
    active: boolean;
    queryData: Query;
    userData: Query;
    recordEdited: boolean;
    newRecord: boolean;
    originalGridData: (GClassCode)[];
    originalGridDataResults: (GClassCode)[];
    currentRecordIndex: number;
    currentSelectedRecord: GClassCode;
    businessUnit: string;
    isScreenReadOnly: boolean;
    criterialClassificationGridState: any;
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

    clear () {
        
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.userData = {
            "active":        true,
            "usingChildren": false
        };
        this.active = true;
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    public getCriterialClassificationGridState(): any {
        return this.criterialClassificationGridState;
    }

    public setCriterialClassificationGridState(criterialClassificationGridState: any): void {
        this.criterialClassificationGridState = criterialClassificationGridState;
    }

    public getCurrentSelectedRecord(): GClassCode {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GClassCode): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): GClassCode[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: GClassCode[]): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): GClassCode[] {
        return this.originalGridDataResults;
    }

    public setOriginalGridDataResults(originalGridDataResults: GClassCode[]): void {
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
    description?: string;
    classCriticalityCode?: string; 
    classification?: string;
}

