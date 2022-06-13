// LINT_TAG 7065A1D8C2BE7B44A65E99DCDDCC395BA708C6133062A7D38C846A2999AC4421
'use strict';
import $log from 'hlog';
import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';


export type CauseCodeDomainEventTypes = 'RECORD_CHANGED' 
    | 'DELETE_DATA' 
    | 'SAVE_DATA' 
    | 'CANCEL_DATA' 
    | 'CREATE_DATA'
    | 'VALIDATE_SAVE_DATA';

@Injectable({
  providedIn: 'root',
})

export class CauseCodeDomain extends EventQueueService<CauseCodeDomainEventTypes, any> implements DomainInterface {    
    mapSource : DataSource;
    active : boolean;
    queryData: {
        usingChildren : boolean;
        preventClosureIfUsed: string;
        [key: string]: any;
    }
    recordEdited : boolean;
    newRecord : boolean;
    saveDataDisable : boolean;
    originalGridData : any [];
    gridSettings : any;
    gridDataResults : any [];
    currentRecordIndex : number;
    currentSelectedRecord : any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    viewOnly: boolean;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        new DataSource({
            "store":    this.originalGridData?.slice(),
            "paginate": false
        });
        this.active = true;
        this.queryData = {
            usingChildren: false,
            preventClosureIfUsed: ""
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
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

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentCauseCodeGridResults() {
        return this.gridDataResults;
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

    setOriginalGridData(originalGridData: GCauseCodes[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentCauseCodeGridResults(currentCauseCodeGridResults: GCauseCodes[]) {
        this.gridDataResults = currentCauseCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCauseCodes) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

}
