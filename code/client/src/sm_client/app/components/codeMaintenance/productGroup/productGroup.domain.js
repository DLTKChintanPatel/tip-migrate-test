// LINT_TAG 1BDBC5B7C1F98147A4CD7EBA06C1C67CEAE2AE9C5ED375919E7A0C3F3C5CD073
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
