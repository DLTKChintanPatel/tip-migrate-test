// LINT_TAG C88C993675932D27A5FBC933BF9396D4EC9D59FEAE8EA3442228536247B5C1D3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class customerMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.customerListGridData = [];
        this.viewOnly = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        this.selectedCustomerSiteData = {};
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
        $log.info( 'customerMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new customerMasterDomain();
    }
}

export default customerMasterDomain;