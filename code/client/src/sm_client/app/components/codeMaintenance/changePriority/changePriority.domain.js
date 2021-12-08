// LINT_TAG 76256E0D0EFF11F713F6C5D47C2D90EDCF489D9F53E10E70A03DE4DD2ACE3BD1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class changePriorityDomain {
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
        this.queryData.usingChildren = false;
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
        $log.info( 'changePriorityDomain ', AP.get( this ) );
    }

    static factory () {
        return new changePriorityDomain();
    }
}

export default changePriorityDomain;