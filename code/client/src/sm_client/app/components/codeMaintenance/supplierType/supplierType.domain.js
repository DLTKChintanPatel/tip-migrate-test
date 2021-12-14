// LINT_TAG FE4F67EBDD23C2BBD9FAEDD98FAEDF92686CB9667A7BDC45BA5396A3489A19F8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SupplierTypeDomain {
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
        this.mapSourceGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.usingChildren = false;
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
        $log.info( 'SupplierTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new SupplierTypeDomain();
    }
}

export default SupplierTypeDomain;