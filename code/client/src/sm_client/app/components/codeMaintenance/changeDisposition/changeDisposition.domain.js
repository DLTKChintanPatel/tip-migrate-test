// LINT_TAG 3E024ADA1EF9462E210C85B25D99E81E89663642C44D7D4AE976239D1C8F62C1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class changeDispositionDomain {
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
        $log.info( 'changeDispositionDomain ', AP.get( this ) );
    }

    static factory () {
        return new changeDispositionDomain();
    }
}

export default changeDispositionDomain;