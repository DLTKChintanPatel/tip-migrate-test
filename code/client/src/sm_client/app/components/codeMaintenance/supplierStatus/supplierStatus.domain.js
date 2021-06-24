// LINT_TAG B6B4769C7679679C4F0B360533AB77BDB9786AB86EF297320553177AFCB3F875
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SupplierStatusDomain {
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
        $log.info( 'SupplierStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new SupplierStatusDomain();
    }
}

export default SupplierStatusDomain;