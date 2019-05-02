// LINT_TAG 93976E5A1BD58DD12B60DC8CE19B8ED120020CE8E66E3F0DA08E71BAAEF46596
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
