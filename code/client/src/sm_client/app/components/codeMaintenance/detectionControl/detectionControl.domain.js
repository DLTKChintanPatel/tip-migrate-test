// LINT_TAG 5BA8DCF8387F81C0CACF98B0D62DDC5C7F8D4393F854056C57D3A3E44660F8F6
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
        this.queryData.usingChildren = false;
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