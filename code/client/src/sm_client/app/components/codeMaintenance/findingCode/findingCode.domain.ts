// LINT_TAG 7DACEFDD6BEE16C786AD89CF8D0B74AECC660D05860D27E8F871B59AFFA26B86
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { GFindingCodes } from 'src/sm_client/app/common/dataservice/domain/gFindingCodes.model';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
export type FindingCodeDomainEventTypes = 'CREATE_RECORD' |
    'FINDING_CODE_RECORD_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_FINDING_CODE_CHANGES';

@Injectable({
    providedIn: 'root',
})
export class FindingCodeDomain extends EventQueueService<FindingCodeDomainEventTypes, any> implements DomainInterface{
    memoMap: Map<any,any>;
    active: boolean;
    recordEdited: boolean;
    queryData:  Query;
    originalGridData: (GFindingCodes) [];
    originalGridDataResults: (GFindingCodes) [];
    booleanFields: (string)[];
    currentSelectedRecord: GFindingCodes;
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
    newRecord?: boolean;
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

    setOriginalGridData(originalGridData: GFindingCodes[]) {
        this.originalGridData = originalGridData;
    }

    setOriginalGridDataResults(originalGridDataResults: GFindingCodes[]) {
        this.originalGridDataResults = originalGridDataResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GFindingCodes) {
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
        this.queryData = {
            "active":       true,
            "includeChild": false
        };
        //this.mapSource = {};
    }

    getBooleanFields() {
        return [
            "isReplacementFinding",
            "isDfltReplacementFinding"
        ];
    }
}
interface Query {
    active?: boolean, 
    findingCode?: string, 
    findingCodeDesc?: string, 
    includeChild?: boolean, 
    isReplacementFinding?: boolean, 
    isDfltReplacementFinding?: boolean,
}
