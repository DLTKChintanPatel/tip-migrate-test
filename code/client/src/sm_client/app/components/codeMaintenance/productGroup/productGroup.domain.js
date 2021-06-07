// LINT_TAG D8B484C3C3588A1187256C1C35BA1E9CF43487E6FED1FD276EEA8ED8A21CD194
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProductGroupDomain {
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
        $log.info( 'productGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new ProductGroupDomain();
    }
}

export default ProductGroupDomain;
