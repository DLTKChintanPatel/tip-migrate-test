// LINT_TAG 31062EE009BDA79ACDC045B7AFC4941578B27C812B927411F1A0017874DF748B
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