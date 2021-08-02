// LINT_TAG 8A8AE2AADFAE6A9D9EAD6F9EEC5170A8D8CDD1D2D130DEFA1BEF2B64FD8A300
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