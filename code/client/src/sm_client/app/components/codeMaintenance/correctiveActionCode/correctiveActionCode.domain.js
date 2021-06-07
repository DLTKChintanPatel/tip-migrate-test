// LINT_TAG 26E2371E0136FF11DD881B809B38976422F75D57ABE29BF7DED9E6400FB5B597
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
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
        $log.info( 'CorrectiveActionCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CorrectiveActionCodeDomain();
    }
}

export default CorrectiveActionCodeDomain;