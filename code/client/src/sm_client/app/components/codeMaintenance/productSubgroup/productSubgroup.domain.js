// LINT_TAG 79D6014D614A9D8FD346364D936E76CB0A3B51CFFCD945CDF74EF7AA8A384E1C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProductSubgroupDomain {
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
        $log.info( 'productSubgroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new ProductSubgroupDomain();
    }
}

export default ProductSubgroupDomain;
