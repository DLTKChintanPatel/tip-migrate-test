// LINT_TAG 546107E748EB972C1EAA0ABAE25F8E34B5925E78BF61D3CECBCB1B43D5038D49
'use strict';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';

const AP = new WeakMap();

export type PartGroupDomainEventTypes = 'RECORD_CHANGED' | 'SAVE_DATA' | 'DELETE_DATA' | 'CREATE_DATA' | 'CANCEL_DATA';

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

    dumpToLog () {
        $log.info( 'PartGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartGroupDomain();
    }
}

export default PartGroupDomain;
