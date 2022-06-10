'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component.js';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GActionCodes } from '../../../common/dataservice/domain/gActionCodes.model';
import DataSource from 'devextreme/data/data_source';
import { isNull } from 'lodash';

export type ActionDomainEventTypes = 'ACTION_RECORD_CHANGED' |
    'SAVE_ACTION_CHANGES';

@Injectable({
  providedIn: 'root',
})
export class ActionDomain extends EventQueueService<ActionDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: GActionCodes;
    originalGridData: GActionCodes[];
    originalGridDataResults: GActionCodes[];
    query: Query;
    isScreenReadOnly: boolean;
    mapSource?: DataSource;
    currentRecordIndex: number;
    actionGridState: any;
    dataGrid: GridComponent;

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
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.query = {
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

    public getActionGridState(): any {
        return this.actionGridState;
    }

    public setActionGridState(actionGridState: any): void {
        this.actionGridState = actionGridState;
    }

    public getCurrentSelectedRecord(): GActionCodes {
        return this.currentSelectedRecord;
    }

    public setCurrentSelectedRecord(currentSelectedRecord: GActionCodes): void {
        if(isNull(currentSelectedRecord)) {
            currentSelectedRecord = {};
        }
        this.currentSelectedRecord = currentSelectedRecord;
    }

    public getOriginalGridData(): GActionCodes[] {
        return this.originalGridData;
    }

    public setOriginalGridData(originalGridData: GActionCodes[]): void {
        this.originalGridData = originalGridData;
    }

    public getOriginalGridDataResults(): GActionCodes[] {
        return this.originalGridDataResults;
    }

    public setOriginalGridDataResults(originalGridDataResults: GActionCodes[]): void {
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
    actionCode?: string;
    actionCodeDesc?: string;
    isReplacementAction?: string; 
}
