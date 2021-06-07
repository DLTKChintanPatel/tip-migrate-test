// LINT_TAG 5E4F2660A93B5212BDB62D1ACEB8F0F673038B7F9E479272048A77F6DFB48E8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class complaintCodeDomain {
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
        $log.info( 'complaintCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new complaintCodeDomain();
    }
}

export default complaintCodeDomain;