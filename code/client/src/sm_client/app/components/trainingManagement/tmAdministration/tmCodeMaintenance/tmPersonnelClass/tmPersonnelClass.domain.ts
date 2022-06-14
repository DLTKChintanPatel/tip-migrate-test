// LINT_TAG 7DACEFDD6BEE16C786AD89CF8D0B74AECC660D05860D27E8F871B59AFFA26B86
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { TmPersonnelClass } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelClass.model';
import {EventQueueService} from '../../../../../appEvent/event.queue.service';
import { GridComponent } from '../../../../tipBasicComponents/grid/grid.component';
export type TmPersonnelClassDomainEventTypes = 'CREATE_DATA' |
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_DATA' | 
    'DELETE_DATA';


const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class TmPersonnelClassDomain extends EventQueueService<TmPersonnelClassDomainEventTypes, any> implements DomainInterface{
    memoMap: Map<any,any>;
    active: boolean;
    queryData:  Query;
    originalGridData: (TmPersonnelClass) [];
    currentGridResults: (TmPersonnelClass) [];
    booleanFields: (string)[];
    currentSelectedRecord: TmPersonnelClass;
    saveDataDisable: boolean;
    currentRecordIndex: number;
    newRecord: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    module: any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;
    mapSource?: DataSource;
    recordEdited: any;
    usingChildren: boolean;
    viewOnly: boolean;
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
    getCurrentGridResults() {
        return this.currentGridResults;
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

    setOriginalGridData(originalGridData: TmPersonnelClass[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TmPersonnelClass[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TmPersonnelClass) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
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
    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }
    clear () {
        this.active = true;
        this.queryData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.usingChildren = false;
    }
}
interface Query {
    personnelClass?: string, 
    personnelClassDesc?: string, 
}
