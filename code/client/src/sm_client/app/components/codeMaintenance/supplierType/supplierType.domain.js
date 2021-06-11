// LINT_TAG D31FD873AA136BF53C04467C2C9A380AC4D063C53231F154C1DB386672DD450C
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