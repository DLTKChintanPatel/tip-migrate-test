// LINT_TAG 4F32EC58BB366C8D8114BDCB68F649DD53CD12D9CF20FC6ED56C560C7503892A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ApprRejectDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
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