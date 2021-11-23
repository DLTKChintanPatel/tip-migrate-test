// LINT_TAG 3B97FB382AC607472A4D92F4033DE239DF74CF263CDC23D6790CB8E63BC0A580
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProductGroupDomain {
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
        $log.info( 'productGroupDomain ', AP.get( this ) );
    }

    static factory () {
        return new ProductGroupDomain();
    }
}

export default ProductGroupDomain;
