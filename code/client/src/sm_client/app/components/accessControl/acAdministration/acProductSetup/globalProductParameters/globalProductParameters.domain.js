// LINT_TAG C2660BF345B1843826CFBC5C4078D637F8068A16CE8A3FAF20F7CC11E9AD414E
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
        this.allAttachmentBarSettings = [];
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