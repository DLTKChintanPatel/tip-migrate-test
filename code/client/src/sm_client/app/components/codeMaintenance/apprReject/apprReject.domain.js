// LINT_TAG 286FD29A744B931374928EDF559692834747AD9E5EF125EC75B13585FC358BE0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ApprRejectDomain {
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
        this.currentSelectedRecord = null;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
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
        $log.info( 'apprRejectDomain ', AP.get( this ) );
    }

    static factory () {
        return new ApprRejectDomain();
    }
}

export default ApprRejectDomain;