// LINT_TAG BA08C6F7176C8B3F50D09EC90827EEE222EC3C4C96C038FE1A47B2D17C1F729E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WorkCenterDomain {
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
        $log.info( 'WorkCenterDomain ', AP.get( this ) );
    }

    static factory () {
        return new WorkCenterDomain();
    }
}

export default WorkCenterDomain;