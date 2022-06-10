// LINT_TAG 7DACEFDD6BEE16C786AD89CF8D0B74AECC660D05860D27E8F871B59AFFA26B86
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { GPlanningType } from '../../../../common/dataservice/domain/gPlanningType.model';
import {EventQueueService} from '../../../../appEvent/event.queue.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
export type PlanningTypeDomainEventTypes = 'CREATE_RECORD' |
    'PLANNING_TYPE_RECORD_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_PLANNING_TYPE_CHANGES';


@Injectable({
    providedIn: 'root',
})
export class PlanningTypeDomain extends EventQueueService<PlanningTypeDomainEventTypes, any> implements DomainInterface{
    memoMap: Map<any,any>;
    active: boolean;
    query:  Query;
    originalGridData: (GPlanningType) [];
    originalGridDataResults: (GPlanningType) [];
    currentSelectedRecord: GPlanningType;
    saveDataDisable: boolean;
    currentRecordIndex: number;
    isNew: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    isScreenReadOnly: boolean;
    module: any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;
    mapSource?: DataSource;
    recordEdited: boolean;
    newRecord: boolean;
    jumpToListTab: number;
    
    constructor() {
        super();
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
    getOriginalGridData() {
        return this.originalGridData;
    }
    getOriginalGridDataResults() {
        return this.originalGridDataResults;
    }
    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GPlanningType[]) {
        this.originalGridData = originalGridData;
    }

    setOriginalGridDataResults(originalGridDataResults: GPlanningType[]) {
        this.originalGridDataResults = originalGridDataResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GPlanningType) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = null;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.query = {
            "active":        true,
            "usingChildren": false
        };
    }
}
interface Query {
    active?: boolean, 
    planningType?: string, 
    usingChildren?: boolean, 
    planningDesc?: string,
}
