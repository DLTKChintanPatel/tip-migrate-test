// LINT_TAG 193D6B950C49724C82F690D0DD690B2F119CD7A7ECC92C1B56CDCEC236D82414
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
        this.gridDataResults = [];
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
