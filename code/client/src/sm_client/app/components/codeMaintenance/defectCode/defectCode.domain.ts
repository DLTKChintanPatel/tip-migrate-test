
// LINT_TAG F5B1187D633D7DE963C4684F2A42DD0388F444CB59A1549A635830E30D358341
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import DataSource from 'devextreme/data/data_source';
import { GDefectCodes } from 'src/sm_client/app/common/dataservice/domain/gDefectCodes.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type DefectCodeDomainEventTypes = 
    'RECORD_CHANGED' 
    | 'DELETE_DATA' 
    | 'SAVE_DATA' 
    | 'CANCEL_DATA' 
    | 'CREATE_DATA'
    | 'VALIDATE_SAVE_DATA';

@Injectable({
  providedIn: 'root',
})

export class DefectCodeDomain extends EventQueueService<DefectCodeDomainEventTypes, any> implements DomainInterface {    
    active : boolean;
    queryData: {
        usingChildren : boolean;
        [key: string]: any;
    }
    userData: {
        usingChildren : boolean;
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
    dataGrid: GridComponent;
    viewOnly: boolean;

    constructor () {
        super();
        this.clear();
    }

    clear() {
        new DataSource({
            "store":    this.originalGridData?.slice(),
            "paginate": false
        });
        this.active = true;
        this.queryData = {
            usingChildren: false,
        };
        this.userData = {
            usingChildren: false,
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

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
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

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'DefectCodeDomain ', this);
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentDefectCodeGridResults() {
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

    setOriginalGridData(originalGridData: GDefectCodes[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentDefectCodeGridResults(currentDefectCodeGridResults: GDefectCodes[]) {
        this.gridDataResults = currentDefectCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GDefectCodes) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
