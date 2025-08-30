// LINT_TAG 120CECB0B3808E3C7633C9DACE2F8290BFC4EBCA40DEAD91B8D7B093C04DEE4E
'use strict';
// TODO: Fix hlog import - import $log from "hlog";

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type CountryCodeDomainEventTypes = 
    'RECORD_CHANGED' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'SAVE_DATA' |
    'VALIDATE_SAVE_DATA';

@Injectable({
    providedIn: 'root',
})
export class DefectLocationDomain extends EventQueueService<CountryCodeDomainEventTypes, any> implements DomainInterface {

    currentRecordIndex: number;
    gridDataResults: (GDefectLocation) [];
    recordEdited: boolean;
    currentSelectedRecord: GDefectLocation;
    originalGridData: (GDefectLocation) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: {
        usingChildren : boolean;
        [key: string]: any;
    };
    userData: {
        usingChildren : boolean;
        [key: string]: any;
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    active: boolean;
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

    clear () {
        this.active = true;
        this.queryData = {
            usingChildren : false
        };
        this.userData = {
            usingChildren : false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.gridSettings = {};
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.viewOnly = false;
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

    getGridDataResults() {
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

    setOriginalGridData(originalGridData: GDefectLocation[]) {
        this.originalGridData = originalGridData;
    }

    setGridDataResults(gridDataResults: GDefectLocation[]) {
        this.gridDataResults = gridDataResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GDefectLocation) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
