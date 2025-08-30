// LINT_TAG C46B6C6649E589AB9200A7D75F79D99E901E68117067B9FC2534AE1ABB4FA106
'use strict';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GFactoryCode } from 'src/sm_client/app/common/dataservice/domain/gFactoryCode.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type FactoryCodeDomainEventTypes = 'FACTORY_CODE_RECORD_CHANGED' | 'SAVE_FACTORY_CODE_CHANGES' | 'CANCEL_FACTORY_CODE_CHANGES' | 'CREATE_FACTORY_CODE_RECORD' | 'DELETE_FACTORY_CODE_RECORD';

@Injectable({
    providedIn: 'root',
})

export class FactoryCodeDomain extends EventQueueService<FactoryCodeDomainEventTypes, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    mapSource: DataSource;
    active: boolean;
    originalGridData: (GFactoryCode) [];
    gridSettings: any;
    gridDataResults: (GFactoryCode)[]
    currentRecordIndex: number;
    currentSelectedRecord: GFactoryCode;
    viewOnly: boolean;
    
    queryData: {
        factoryCode: string,
        factoryDesc: string,
        appliesToAm: string,
        appliesToIp: string,
        appliesToRi: string,
        appliesToNc: string,
        appliesToCa: string,
        appliesToDm: string,
        usingChildren: boolean
    };
    userData: {
        factoryCode: string,
        factoryDesc: string,
        appliesToAm: string,
        appliesToIp: string,
        appliesToRi: string,
        appliesToNc: string,
        appliesToCa: string,
        appliesToDm: string,
        usingChildren: boolean
    };
    businessUnit: string;
    dataGrid: GridComponent;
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

    clear () {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {
            factoryCode: "",
            factoryDesc: "",
            appliesToAm: null,
            appliesToIp: null,
            appliesToRi: null,
            appliesToNc: null,
            appliesToCa: null,
            appliesToDm: null,
            usingChildren: false
        };
        this.userData = {
            factoryCode: "",
            factoryDesc: "",
            appliesToAm: null,
            appliesToIp: null,
            appliesToRi: null,
            appliesToNc: null,
            appliesToCa: null,
            appliesToDm: null,
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'FactoryCodeDomain ', AP.get( this ) );
    }
    
    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentFactoryCodeGridResults() {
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

    setOriginalGridData(originalGridData: GFactoryCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentFactoryCodeGridResults(currentFactoryCodeGridResults: GFactoryCode[]) {
        this.gridDataResults = currentFactoryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GFactoryCode) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
