// LINT_TAG 34F3FE28E4A957BD9F75A88BA8F2A61746806C4B2346CA863779F29487557C30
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