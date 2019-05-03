// LINT_TAG E3FD81277C1B7CBE0602214BC72C6A0CB624E953FE1D9E1EDAFA2E29A361A80E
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
