// LINT_TAG 28915601E9DB0D0809A8C5E72A50B1279CC76998F33CCC36D0C9EA23017072DD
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