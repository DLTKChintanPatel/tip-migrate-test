// LINT_TAG 82DDC1E717711FF00323BDE0D48308CBE17EFFD2C663E9DA9806E2F635D322BE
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
        $log.info( 'WorkCenterDomain ', AP.get( this ) );
    }

    static factory () {
        return new WorkCenterDomain();
    }
}

export default WorkCenterDomain;