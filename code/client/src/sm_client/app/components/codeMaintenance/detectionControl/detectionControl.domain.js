// LINT_TAG 38C381BB50EAB33DD958088745A5262962C35BED497A9825341C58B7AEDA008E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DetectionControlDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.activeQuery = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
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