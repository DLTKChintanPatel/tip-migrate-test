// LINT_TAG ECDE1CF7A46835183AC371802C6A562F056C0580A0C5D5687AD029455245AA50
'use strict';
const AP = new WeakMap();
class globalProductParametersDomain {
    constructor() {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.historyGridData = [];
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