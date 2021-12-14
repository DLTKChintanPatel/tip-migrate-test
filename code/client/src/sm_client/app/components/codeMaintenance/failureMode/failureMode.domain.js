// LINT_TAG 568E02DBA550F6EB530B0BBCFF8FB8E3E7D29EB50493650BE9E65A7042B5E3D6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FailureModeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.activeQuery = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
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
        $log.info( 'failureModeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FailureModeDomain();
    }
}

export default FailureModeDomain;