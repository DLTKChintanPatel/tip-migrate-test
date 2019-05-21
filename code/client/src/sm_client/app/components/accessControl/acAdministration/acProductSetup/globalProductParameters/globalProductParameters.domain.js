// LINT_TAG F67443A8C3C52DE3873222315C2D0E27692C7B621405D31B76FF1A67E30352D2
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