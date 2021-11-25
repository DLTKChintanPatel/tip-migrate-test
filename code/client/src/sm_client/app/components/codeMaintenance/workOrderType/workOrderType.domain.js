// LINT_TAG C4F58DF3AE314871DA4D4A04F2255E4C31A2AF050494EDE01E50A3C5ADA717D1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WorkOrderTypeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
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