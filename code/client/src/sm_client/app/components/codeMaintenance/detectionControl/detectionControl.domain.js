// LINT_TAG FB3C3E17F29E4088D59764956280C5670B9C00FB11545441861E316ADA4606EE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DetectionControlDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = {};
        this.currentRecordIndex = 0;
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
        $log.info( 'detectionControlDomain ', AP.get( this ) );
    }

    static factory () {
        return new DetectionControlDomain();
    }
}

export default DetectionControlDomain;