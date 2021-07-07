// LINT_TAG E76CC811744DBE9E400E71D1DA0764B8D0587EFAA0D47D33D741044C867F5FD4
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WorkOrderTypeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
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

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'WorkOrderTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new WorkOrderTypeDomain();
    }
}

export default WorkOrderTypeDomain;