// LINT_TAG C49292027E03E4ADFD1BD57609141E1B284F07B265D4D1C104816ACC73F4016B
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
        this.gridDataResults = [];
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