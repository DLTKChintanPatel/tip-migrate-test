// LINT_TAG 546107E748EB972C1EAA0ABAE25F8E34B5925E78BF61D3CECBCB1B43D5038D49
'use strict';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';

const AP = new WeakMap();

export type PartGroupDomainEventTypes = 'RECORD_CHANGED' | 'SAVE_DATA' | 'DELETE_DATA' | 'CREATE_DATA' | 'CANCEL_DATA' | 'LANGUAGE_READY' | 'UPDATE_LANG';

class PartGroupDomain extends EventQueueService<PartGroupDomainEventTypes, any> implements DomainInterface {
    mapSource: any[];
    active: boolean;
    queryData: {
        usingChildren: boolean,
        partGroup: string,
        partGroupDesc: string,
        clauseCode: string,
    };
    newRecord: boolean;
    saveDataDisable: boolean;
    recordEdited: boolean;
    originalGridData: any[];
    gridSettings: any;
    gridDataResults: any[];
    currentRecordIndex: number;
    currentSelectedRecord: any;
    businessUnit: string;
    viewOnly: boolean;
    dataGrid: GridComponent;
    deleteDisable: boolean;
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return false;
    }
    
    createRecord() {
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
        this.mapSource = [];
        this.active = true;
        this.queryData = {
            usingChildren: false,
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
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
    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentCodeGridResults() {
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

    setOriginalGridData(originalGridData: any[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentCodeGridResults(currentFactoryCodeGridResults: any[]) {
        this.gridDataResults = currentFactoryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    dumpToLog () {
        $log.info( 'PartGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartGroupDomain();
    }
}

export default PartGroupDomain;
