// LINT_TAG 3E60E1BCB8887B647CEB624AAADFBCC014FC46799E52652226FC6D3E10766D38
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FailureModeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = {};
        this.currentRecordIndex = 0;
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
        $log.info( 'failureModeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FailureModeDomain();
    }
}

export default FailureModeDomain;