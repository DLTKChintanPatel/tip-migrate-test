// LINT_TAG 928951DD787D02F2AE2705A017DB65FA26A88315A9E69B30BA7755185D18F5D
'use strict';
const AP = new WeakMap();
class globalProductParametersDomain {
    constructor() {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.historyGridData = [];
        this.currentGridResults = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.viewOnly = false;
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

    setCurrentSelected(record) {
        this.currentSelectedRecord = record;
        this.currentSelectedRecordOriginal = angular.copy(this.currentSelectedRecord);
    }

    dumpToLog () {
        $log.info( 'globalProductParametersDomain ', AP.get( this ) );
    }

    static factory() {
        return new globalProductParametersDomain();
    }
}

export default globalProductParametersDomain;