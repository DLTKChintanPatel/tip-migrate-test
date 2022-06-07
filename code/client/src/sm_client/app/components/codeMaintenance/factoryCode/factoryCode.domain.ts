// LINT_TAG C46B6C6649E589AB9200A7D75F79D99E901E68117067B9FC2534AE1ABB4FA106
'use strict';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { EventQueueService } from '../../../appEvent/event.queue.service';

const AP = new WeakMap();

export type FactoryCodeDomainEventTypes = 'FACTORY_CODE_RECORD_CHANGED' | 'SAVE_FACTORY_CODE_CHANGES' | 'CANCEL_FACTORY_CODE_CHANGES' | 'CREATE_FACTORY_CODE_RECORD' | 'DELETE_FACTORY_CODE_RECORD';

class FactoryCodeDomain extends EventQueueService<FactoryCodeDomainEventTypes, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    mapSource: DataSource;
    active: boolean;
    originalGridData: any;
    gridSettings: any;
    gridDataResults: any[]
    currentRecordIndex: number;
    currentSelectedRecord: any;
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
    businessUnit: string;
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
        this.mapSource = undefined;
        this.active = true;
        this.queryData = {
            factoryCode: null,
            factoryDesc: null,
            appliesToAm: undefined,
            appliesToIp: undefined,
            appliesToRi: undefined,
            appliesToNc: undefined,
            appliesToCa: undefined,
            appliesToDm: undefined,
            usingChildren: false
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
        $log.info( 'FactoryCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FactoryCodeDomain();
    }
}

export default FactoryCodeDomain;
