// LINT_TAG A9F1945339E542EDF39F768E2BB8CC39EBB66B87A4283A19E5E138A7CC9AC146
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RepairOrderDomain {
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
        $log.info( 'RepairOrderDomain ', AP.get( this ) );
    }

    static factory () {
        return new RepairOrderDomain();
    }
}

export default RepairOrderDomain;