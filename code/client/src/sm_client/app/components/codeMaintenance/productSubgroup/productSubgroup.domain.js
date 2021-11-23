// LINT_TAG 238659A1C47249832975794950B5DEA65428BE5B3D4DC71ED346CB9D6A82B4A0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProductSubgroupDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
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
