// LINT_TAG CC5B0D9BD613215F8C88FB61E914939C6CDD9FE05184DBCA9FC2446A12AD4579
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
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