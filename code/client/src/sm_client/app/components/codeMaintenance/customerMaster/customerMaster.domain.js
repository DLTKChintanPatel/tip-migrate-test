// LINT_TAG D4C0955463FC6B6CA2D25BA99E83AEB5E9325ABC72CC8603071BDF6743928B93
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
        this.viewOnly = false;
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